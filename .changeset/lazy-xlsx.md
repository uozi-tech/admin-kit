---
'@uozi-admin/curd': patch
---

导出 Excel 所用的 `xlsx` 改为点击导出时才加载，不再进入应用的首屏代码（约 318 KB）；`useExport` 的 `exportExcel` 现在返回 Promise，文件写出后完成。
