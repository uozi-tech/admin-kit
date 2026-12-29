import type { Ref } from 'vue'
import type { ExportColumn, StdTableColumn } from '../types'
import { cloneDeep, get, set } from 'lodash-es'
import { computed, reactive, watch } from 'vue'

export function useExport(config: {
  columns: StdTableColumn[]
  api?: (params: Record<string, any>) => Promise<any>
}) {
  const exportExcel = async (selectedRowKey, selectedRows) => {
    if (config.api) {
      await config.api({ id: selectedRowKey })?.then(res => excel(config.columns, res.data))
    }
    else {
      await excel(config.columns, selectedRows)
    }
  }

  const state = reactive({
    indeterminate: false,
    checkAll: true,
  })

  const exportColumns = computed(() =>
    (config.columns as ExportColumn[])
      .filter(item => !item.hiddenInExport)
      .map((item) => {
        const column = cloneDeep(item)
        // if (typeof item.title === 'function')
        //   item.title = item.title()
        if (Array.isArray(column.dataIndex))
          column.dataIndex = column.dataIndex.join('.')
        column.checked = true
        return column
      }),
  ) as Ref<ExportColumn[]>

  const onCheckAllChange = () => {
    state.indeterminate = false
    exportColumns.value = exportColumns.value.map((item) => {
      item.checked = state.checkAll
      return item
    })
  }
  watch(
    exportColumns,
    (val) => {
      const checkedCount = val.filter(item => item.checked).length
      state.indeterminate = checkedCount > 0 && checkedCount < val.length
      state.checkAll = checkedCount === val.length
    },
    { deep: true },
  )

  return {
    exportExcel,
    exportColumns,
    state,
    onCheckAllChange,
  }
}

async function excel(columns: StdTableColumn[], data: Record<string, any>[]) {
  // xlsx 体积较大且只在导出时使用，按需加载以免进入应用的首屏代码
  const { utils, writeFile } = await import('xlsx')

  columns.forEach((column) => {
    data.forEach((item) => {
      if (column.customRender) {
        const text = get(item, column.dataIndex)
        set(item, column.dataIndex, column.customRender({
          text,
          record: item,
          column,
          export: true,
        }))
      }
    })
  })

  const worksheet = utils.json_to_sheet(data)
  const workbook = utils.book_new()

  utils.book_append_sheet(workbook, worksheet, 'Dates')
  writeFile(workbook, `test.xlsx`)
}
