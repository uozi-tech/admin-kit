import type { StdTableColumn } from '../../types'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { useExport } from '../../composables/useExport'

const xlsx = vi.hoisted(() => ({
  loads: 0,
  writeFile: vi.fn(),
}))

vi.mock('xlsx', async (importOriginal) => {
  xlsx.loads++
  const original = await importOriginal<typeof import('xlsx')>()
  return { utils: original.utils, writeFile: xlsx.writeFile }
})

const columns: StdTableColumn[] = [
  { title: 'Name', dataIndex: 'name' },
  {
    title: 'Status',
    dataIndex: 'status',
    customRender: ({ text }) => text === 1
      ? 'on'
      : 'off',
  },
]

function written() {
  const [workbook, fileName] = xlsx.writeFile.mock.lastCall!
  const sheet = workbook.Sheets.Dates
  return {
    fileName,
    cells: ['A1', 'B1', 'A2', 'B2'].map(cell => sheet[cell]?.v),
  }
}

describe('useExport', () => {
  beforeEach(() => xlsx.writeFile.mockClear())

  it('点击导出时才加载 xlsx', async () => {
    const { exportExcel } = useExport({ columns })
    expect(xlsx.loads).toBe(0)

    await exportExcel([1], [
      { name: 'a', status: 1 },
    ])

    expect(xlsx.loads).toBe(1)
    expect(written()).toEqual({
      fileName: 'test.xlsx',
      cells: ['name', 'status', 'a', 'on'],
    })
  })

  it('配置了导出接口时导出接口返回的数据', async () => {
    const api = vi.fn().mockResolvedValue({
      data: [
        { name: 'b', status: 0 },
      ],
    })
    const { exportExcel } = useExport({ columns, api })

    await exportExcel([2], [])

    expect(api).toHaveBeenCalledWith({
      id: [2],
    })
    expect(written().cells).toEqual(['name', 'status', 'b', 'off'])
  })
})
