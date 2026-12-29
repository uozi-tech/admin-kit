# @uozi-admin/curd

## 6.1.3

### Patch Changes

- [#648](https://github.com/uozi-tech/admin-kit/pull/648) [`6423160`](https://github.com/uozi-tech/admin-kit/commit/6423160733e4753104547834258833de2d21a632) Thanks [@0xJacky](https://github.com/0xJacky)! - 导出 Excel 所用的 `xlsx` 改为点击导出时才加载，不再进入应用的首屏代码（约 318 KB）；`useExport` 的 `exportExcel` 现在返回 Promise，文件写出后完成。

## 6.1.2

### Patch Changes

- [#646](https://github.com/uozi-tech/admin-kit/pull/646) [`ea92b76`](https://github.com/uozi-tech/admin-kit/commit/ea92b76a7fc2392f9108bc7636750e292bcd9071) Thanks [@0xJacky](https://github.com/0xJacky)! - 密码框不再默认限制为 20 位，避免更长的密码被静默截断，需要上限时请配置 `maxlength`；生成的密码改用密码学安全的随机数，长度为 20 位且不超过 `maxlength`（此前会多出 1 位）。

## 6.1.1

### Patch Changes

- [#632](https://github.com/uozi-tech/admin-kit/pull/632) [`667f7e1`](https://github.com/uozi-tech/admin-kit/commit/667f7e1f264614594592791dd9b7832d21369ea9) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): 修复表格横向滚动时顶部滚动条与表格互相回写导致的抖动；peer 依赖 @vueuse/core、@vueuse/router 放宽为 ^14.4.0 || ^15.0.0

## 6.1.0

### Minor Changes

- [#599](https://github.com/uozi-tech/admin-kit/pull/599) [`c72248b`](https://github.com/uozi-tech/admin-kit/commit/c72248b4c2eaa368e8635d5335b6e6ad560295a5) Thanks [@renovate](https://github.com/apps/renovate)! - vue-router 的 peerDependency 范围由 `>=4.6.4` 收紧为 `>=5.3.1`，不再支持 vue-router 4，请先将项目升级到 vue-router 5.3.1 及以上。

## 6.0.3

### Patch Changes

- [#592](https://github.com/uozi-tech/admin-kit/pull/592) [`e81239d`](https://github.com/uozi-tech/admin-kit/commit/e81239d6c04566b0b7f31af9638dc015791bbc1a) Thanks [@0xJacky](https://github.com/0xJacky)! - 修复批量编辑弹窗的预览表格未调用列的 customRender，导致显示原始值（如 id、枚举值、ISO 时间）的问题。

- [#597](https://github.com/uozi-tech/admin-kit/pull/597) [`8a2261b`](https://github.com/uozi-tech/admin-kit/commit/8a2261b75a9f2c75fbb7ab2c14543464baead946) Thanks [@0xJacky](https://github.com/0xJacky)! - StdForm、StdFormController、StdSelector 的 defineModel 对象/数组默认值改为工厂函数，避免多个实例共享同一个默认对象，并兼容新版 Vue 的类型检查。

## 6.0.2

### Patch Changes

- [`3d63bb0`](https://github.com/uozi-tech/admin-kit/commit/3d63bb0433661cc368b0bad7ee87a2a4ff866ef9) Thanks [@akinoccc](https://github.com/akinoccc)! - 修复列设置后表头与表体错位，并兼容迁移已有用户的列顺序与显隐配置。

## 6.0.1

### Patch Changes

- fix(search): 搜索表单手动输入类型提交前自动去除首尾空格，并补充 less 构建依赖配置。

## 6.0.0

### Major Changes

- [`f51da2c`](https://github.com/uozi-tech/admin-kit/commit/f51da2cf5f5f4128af859a1d614e03d661d65b7f) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: change event handler from focus to click in StdSelector component

## 5.1.1

### Patch Changes

- [`02a5f3d`](https://github.com/uozi-tech/admin-kit/commit/02a5f3d0bdc4eaef7e7e5b54e4e4266d16a9726c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: format conflict issue

## 5.1.0

### Minor Changes

- [`673b034`](https://github.com/uozi-tech/admin-kit/commit/673b034e810cadfb8648ad5d7d6486ccb1899e3b) Thanks [@akinoccc](https://github.com/akinoccc)! - feat: update StdSearch component to handle form submission with @finish event

## 5.0.1

### Patch Changes

- [`357dc55`](https://github.com/uozi-tech/admin-kit/commit/357dc5538172d9d2949fa6cfc3dfb66c6cde38b2) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: functional label issue of StdSelect

## 5.0.0

### Major Changes

- [`46efd57`](https://github.com/uozi-tech/admin-kit/commit/46efd57f972bba919e0190689e50dc654b1ea5df) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor: migrate to ant-design-vue-next

## 4.19.5

### Patch Changes

- [`1b6d550`](https://github.com/uozi-tech/admin-kit/commit/1b6d550dd92a4fc39b4662a262186e299429b5ba) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(StdCurd): add isTrash prop to beforeActions and afterActions templates for enhanced conditional rendering

## 4.19.4

### Patch Changes

- [`66ac73b`](https://github.com/uozi-tech/admin-kit/commit/66ac73b8e30741a8b92cb2a88b31a9bcd4dd8dac) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(StdTable): pass isTrash prop to action components for conditional rendering

## 4.19.3

### Patch Changes

- [`8eb5720`](https://github.com/uozi-tech/admin-kit/commit/8eb57208b12ed13b5df9ec2c422c2b48edfdbf25) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(StdCurd): update delete button visibility logic to only depend on trash state

## 4.19.2

### Patch Changes

- [`bebd451`](https://github.com/uozi-tech/admin-kit/commit/bebd451283d09f9774a1f0b3aca3024f49914fc4) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(TableTopScrollbar): add horizontal scrollbar detection and improve styling

## 4.19.1

### Patch Changes

- [`0354595`](https://github.com/uozi-tech/admin-kit/commit/0354595b5180bd0d1feb9ec5b516de919d18f48a) Thanks [@0xJacky](https://github.com/0xJacky)! - refactor(StdTable): streamline column filtering logic by introducing tableColumns computed property

## 4.19.0

### Minor Changes

- [`9d34f2e`](https://github.com/uozi-tech/admin-kit/commit/9d34f2efb3bde28d5ba356644a52a7f883b3e1df) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add TableTopScrollbar component

## 4.18.6

### Patch Changes

- [`51d8703`](https://github.com/uozi-tech/admin-kit/commit/51d870305362492deb96b44264ae20ea4f18ba4c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): filter out hidden columns in StdTable component

- [`5a74d2f`](https://github.com/uozi-tech/admin-kit/commit/5a74d2f2f0a4cd477995d6cf848c5529f95e3b95) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(table): dual-track state management for query with optional router integration

## 4.18.5

### Patch Changes

- [`4453192`](https://github.com/uozi-tech/admin-kit/commit/445319247487a5fa6a10a2f2b2ca1ba6672ebdb6) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(table): dual-track state management for query with optional router integration

## 4.18.4

### Patch Changes

- [`57dd8db`](https://github.com/uozi-tech/admin-kit/commit/57dd8dbe51e0035db640d4dc5c3f124f6a130192) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): simplify column initialization by using availableColumns directly

## 4.18.3

### Patch Changes

- [`e3d0153`](https://github.com/uozi-tech/admin-kit/commit/e3d015309f3fbc16caf3aec4185408f949934289) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): failed to release v4.18.2

## 4.18.2

### Patch Changes

- [`9d675a2`](https://github.com/uozi-tech/admin-kit/commit/9d675a25770008c2b024dd52664478a65ff65032) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): remove hiddenInTable property handling in StdTable and TableColumnSettings components

## 4.18.1

### Patch Changes

- [`c46e3e7`](https://github.com/uozi-tech/admin-kit/commit/c46e3e7f92c4c6c720421c6d2f8a8743cbcfd947) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): filter out hidden columns in StdTable component

## 4.18.0

### Minor Changes

- [`d117d9d`](https://github.com/uozi-tech/admin-kit/commit/d117d9d706d70e7e224bb0bde7a16e1a95de2a5c) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add resetSearchForm event to StdCurd and StdTable components

## 4.17.4

### Patch Changes

- [`d0383a7`](https://github.com/uozi-tech/admin-kit/commit/d0383a76487152e3fa1c0d84a78cc77d86caafa9) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): improve column initialization logic in TableColumnSettings and StdTable components

## 4.17.3

### Patch Changes

- [`5697420`](https://github.com/uozi-tech/admin-kit/commit/569742075d70b218f9481e6a43c24180aaf57d4e) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): update StdSelector to set value as an empty string instead of undefined for radio selection

## 4.17.2

### Patch Changes

- [`f66cd97`](https://github.com/uozi-tech/admin-kit/commit/f66cd972a73618dd580b4af9b51bcb6abec019a1) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [types] extend FormItemType to include DefineSetupFnComponent for enhanced component definition

## 4.17.1

### Patch Changes

- [`db4eae2`](https://github.com/uozi-tech/admin-kit/commit/db4eae2d65bb03eda4f4195dc250d6af4c2ec0ed) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(TableColumnSettings): add dark mode styles

## 4.17.0

### Minor Changes

- [`ae2a64b`](https://github.com/uozi-tech/admin-kit/commit/ae2a64b0a12311f11f76aa19f79a77afd9e28e1f) Thanks [@0xJacky](https://github.com/0xJacky)! - feat: implement request cancellation for GET requests

## 4.16.13

### Patch Changes

- [`ae8d1bd`](https://github.com/uozi-tech/admin-kit/commit/ae8d1bdd1f69656972571e22f496f957b62a3f2c) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add preloading logic in StdSelector to prioritize preloadedData over API calls

## 4.16.12

### Patch Changes

- [`5762db4`](https://github.com/uozi-tech/admin-kit/commit/5762db4107a16605ab95bcb68bfa87c1a386e66a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): refine value handling in StdFormController and StdSelect, add maskIsNumberKey to SelectConfig, and fixed zero issue

## 4.16.11

### Patch Changes

- [`a6ab532`](https://github.com/uozi-tech/admin-kit/commit/a6ab532d6962a77da995fd0525566d43704b3590) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update payload handling in StdCurd and improve form data reactivity in StdFormController

## 4.16.10

### Patch Changes

- [`1b265cd`](https://github.com/uozi-tech/admin-kit/commit/1b265cd701a891f18c20633f435cac4e4ab60e05) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): custom route query not sync to route query

## 4.16.9

### Patch Changes

- [`de719f5`](https://github.com/uozi-tech/admin-kit/commit/de719f5e1e51cf166dc4b2e0f281b33f71914edf) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): adjust disabled state logic in StdFormController and set edit disabled in UserList

## 4.16.8

### Patch Changes

- [`df01ae6`](https://github.com/uozi-tech/admin-kit/commit/df01ae6f7d1c7e3c507c3388dd6a881c4df4df6c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update modal body style configuration in StdCurd and UserList components

## 4.16.7

### Patch Changes

- [`4e5929a`](https://github.com/uozi-tech/admin-kit/commit/4e5929a9018799530a38df70ad549b970d07ad22) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdCurd component to conditionally set overflowY style based on bodyHeight

## 4.16.6

### Patch Changes

- [`ff19302`](https://github.com/uozi-tech/admin-kit/commit/ff19302b9fe4810a018d01642dac288ae5255b7d) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): remove unnecessary console log in StdFormController for cleaner code

## 4.16.5

### Patch Changes

- [`7f8b3f9`](https://github.com/uozi-tech/admin-kit/commit/7f8b3f98cb9fecf2e1b62ec2837f9934ec596d00) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdCurd and StdSelect components to handle default values more effectively

- [`59d1879`](https://github.com/uozi-tech/admin-kit/commit/59d18791844a09f2e01659a46393966f594c274f) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): enhance StdFormController and StdSelect components to utilize cloneDeep for better default value handling

## 4.16.4

### Patch Changes

- [`828a549`](https://github.com/uozi-tech/admin-kit/commit/828a54908c244002f4be3ec23ba9a758cd9c473d) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update modal body style to prevent horizontal overflow in StdCurd component

## 4.16.3

### Patch Changes

- [`3e36e02`](https://github.com/uozi-tech/admin-kit/commit/3e36e021eb8f824da11af3c39d11b72b45c221e1) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): enhance value retrieval logic in StdFormController for better default handling

- [`5ab9af4`](https://github.com/uozi-tech/admin-kit/commit/5ab9af4adc64313d5e4c9908be77202048d7b06a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): allow dynamic modal width in StdCurd component

## 4.16.2

### Patch Changes

- [`add6b0b`](https://github.com/uozi-tech/admin-kit/commit/add6b0b13795f4d8d5e491eef36c92bb5fa6adbc) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): remove debug output from StdForm component

## 4.16.1

### Patch Changes

- [`50ee849`](https://github.com/uozi-tech/admin-kit/commit/50ee849774a4c3c5059792eda08983f885730e16) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor(curd): simplify StdUpload

## 4.16.0

### Minor Changes

- [`9cb1706`](https://github.com/uozi-tech/admin-kit/commit/9cb1706de573fbb19a5e957af843ff08a0ea5551) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add new component of `ConfigProvider`

## 4.15.11

### Patch Changes

- [`7578e0d`](https://github.com/uozi-tech/admin-kit/commit/7578e0dc979163d189d21bdd80619d94d2110238) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): extend dayjs plugins for enhanced date handling in CurdConfig

- [`d0002c6`](https://github.com/uozi-tech/admin-kit/commit/d0002c608404d573b487156195baedcaeaaf60fb) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): remove fixed height for modal

## 4.15.10

### Patch Changes

- [`da52bed`](https://github.com/uozi-tech/admin-kit/commit/da52bed683244b0d546de47cda3db6d8ff9cd8e5) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [date-range] dayjs error

## 4.15.9

### Patch Changes

- [`8034135`](https://github.com/uozi-tech/admin-kit/commit/80341356cab54203618bcf51e812136173be88a9) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): add optional chaining for API method calls in StdBatchEdit and StdDetail components

- [`c6d956c`](https://github.com/uozi-tech/admin-kit/commit/c6d956c7b96a07b3fdf492894667f8a828f6e558) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): make API methods optional in CurdApi interface and add null checks in StdCurd component

- [`8365491`](https://github.com/uozi-tech/admin-kit/commit/83654913b7a9e4fad87d711780d2c80b768fcda8) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): enhance StdFormItem type definitions and improve form item props handling

## 4.15.8

### Patch Changes

- [`490bf13`](https://github.com/uozi-tech/admin-kit/commit/490bf1311287561b02b3ec2d7971ffba83a56ae7) Thanks [@akinoccc](https://github.com/akinoccc)! - chore: update vue and related dependencies to version 3.5.21, enhance type definitions in form and table modules

- [`51c1e67`](https://github.com/uozi-tech/admin-kit/commit/51c1e67ca251fa8c347ea21520776b8f2a85b68d) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): restore form data watch functionality in StdFormController and clean up FormItemType definition

## 4.15.7

### Patch Changes

- [`040d583`](https://github.com/uozi-tech/admin-kit/commit/040d58308381244c461a80514693f7d58c0ca770) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(types): extend FormItemType to include any type for improved flexibility

## 4.15.6

### Patch Changes

- [`acd3bdd`](https://github.com/uozi-tech/admin-kit/commit/acd3bddcf7ef2c6749cc5cd4883d72db86743bda) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdFormController to improve form data handling and enhance type definition for form item

## 4.15.5

### Patch Changes

- [`f600493`](https://github.com/uozi-tech/admin-kit/commit/f600493494a6f6089876882b6b7de916cb6b7afd) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): slots passing issue

## 4.15.4

### Patch Changes

- [`aaaeaea`](https://github.com/uozi-tech/admin-kit/commit/aaaeaeae3e929ad10e4b1726b0fe4c1727dd756b) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdTable component to handle undefined values for sorting parameters and improve sorting logic

## 4.15.3

### Patch Changes

- [`bc8a000`](https://github.com/uozi-tech/admin-kit/commit/bc8a0005790ac827e3a573c2da99c8ccc94f8ccb) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): handle undefined sortOrder in StdTable component for better sorting logic

## 4.15.2

### Patch Changes

- [`0f06c6e`](https://github.com/uozi-tech/admin-kit/commit/0f06c6e69926e19cbb7ae13cfb7ca57e51a34dbe) Thanks [@akinoccc](https://github.com/akinoccc)! - chore(curd): remove console log from value watcher for cleaner output

- [`7bb0c9c`](https://github.com/uozi-tech/admin-kit/commit/7bb0c9c51b26f3491fbf2bc9d8f7b45abe6cc17a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): reset sorting values in StdTable component on table change

## 4.15.1

### Patch Changes

- [`c447d5a`](https://github.com/uozi-tech/admin-kit/commit/c447d5a1c1d7e7c00171b00e0deba961c49a02a7) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): enhance StdFormController with computed value handling and dependency tracking

## 4.15.0

### Minor Changes

- [`0ef4b25`](https://github.com/uozi-tech/admin-kit/commit/0ef4b25476c9f6bda9463f8dd8006e3199210409) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add custom render with slot

## 4.14.0

### Minor Changes

- [`2a225d8`](https://github.com/uozi-tech/admin-kit/commit/2a225d84540b0f86e7967b694ec270d6f67012f1) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add dynamic disable and improve typedef

### Patch Changes

- [`29d06ac`](https://github.com/uozi-tech/admin-kit/commit/29d06ac9acf8bb1543eca556dc86b41fae848db0) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [StdSelector] options do not update when props options changed

## 4.13.0

### Minor Changes

- [`15cb032`](https://github.com/uozi-tech/admin-kit/commit/15cb032819beef93f6ea9e57aaac9f9e3425fe32) Thanks [@akinoccc](https://github.com/akinoccc)! - feat: add dynamic field visibility and required calculation for forms

## 4.12.0

### Minor Changes

- [`4fab61a`](https://github.com/uozi-tech/admin-kit/commit/4fab61a978a9ae18da7f78cbfffb03cd99d7c8d4) Thanks [@akinoccc](https://github.com/akinoccc)! - feat: add dynamic field visibility and required calculation for forms

### Patch Changes

- [`3b3bfc8`](https://github.com/uozi-tech/admin-kit/commit/3b3bfc84e1b2ad51fcb8b4f4baece9ecf3eedd50) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): typedef error

- [`e781f54`](https://github.com/uozi-tech/admin-kit/commit/e781f54d7da9d9d43855b3a507c815d3ce2ccfe7) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): typedef error

## 4.12.0

### Minor Changes

- [#431](https://github.com/uozi-tech/admin-kit/pull/431) [`027cc7a`](https://github.com/uozi-tech/admin-kit/commit/027cc7ad398ba795f6a5a99d56f3c438bb3a3e51) Thanks [@copilot-swe-agent](https://github.com/apps/copilot-swe-agent)! - feat: set max height for ant design modal and selector table

## 4.11.1

### Patch Changes

- [`8cf6c25`](https://github.com/uozi-tech/admin-kit/commit/8cf6c2550e9a7cfca71fa8433f150552d06e5c2f) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): new table columns do not display in table if exist storage

## 4.11.0

### Minor Changes

- [`291ab8e`](https://github.com/uozi-tech/admin-kit/commit/291ab8e1ef1f1304dca1e40d0ee7e202b9c20a54) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add global date format

## 4.10.6

### Patch Changes

- [`b6cd4c4`](https://github.com/uozi-tech/admin-kit/commit/b6cd4c477cf8a93dce5d22b9b4a810f2cd36478f) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): add immediate option to deep watcher in StdFormController

- [`ce678a3`](https://github.com/uozi-tech/admin-kit/commit/ce678a3bc5e618c0b4e6a55b947f99863ab538eb) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdForm to use FormInstance for form reference

## 4.10.5

### Patch Changes

- [`09b2c97`](https://github.com/uozi-tech/admin-kit/commit/09b2c97cca21696e52621c92e9e8d63a817aef9c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [StdSearch] form actions style issue

## 4.10.4

### Patch Changes

- [`0823ba6`](https://github.com/uozi-tech/admin-kit/commit/0823ba6d372bbf6fe8101210c2f61adc339d9302) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [StdSearch] align bottom between form and actions

- [`71db075`](https://github.com/uozi-tech/admin-kit/commit/71db075c736f777fa80ec32f06a9f98b16e89bd5) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [TableColumnSettings] check all not take effect

## 4.10.3

### Patch Changes

- [`e8ce36e`](https://github.com/uozi-tech/admin-kit/commit/e8ce36e7791f48517a7b736a761298047bc502cf) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): default value not take effect

## 4.10.2

### Patch Changes

- [`4f795ea`](https://github.com/uozi-tech/admin-kit/commit/4f795ea28a8f550ee232dbceb9913236ecc18eb0) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(StdCurd): move batch edit btn to search form action slot

## 4.10.1

### Patch Changes

- [`7e84d70`](https://github.com/uozi-tech/admin-kit/commit/7e84d70fe980cd9ef6dd537c334e6b4da82dd0e1) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(TableColumnSettings): update default column initialization to exclude hidden columns

## 4.10.0

### Minor Changes

- [`e4bf1fb`](https://github.com/uozi-tech/admin-kit/commit/e4bf1fb3750c09bbdff4f351197b99fb0b22a7c6) Thanks [@0xJacky](https://github.com/0xJacky)! - refactor: route query handling in StdTable

## 4.9.6

### Patch Changes

- [`42425bd`](https://github.com/uozi-tech/admin-kit/commit/42425bdfd7b955261d5e99363b2a9348f3a9420c) Thanks [@0xJacky](https://github.com/0xJacky)! - enhance(search): add collapsible functionality and improved layout

## 4.9.5

### Patch Changes

- [`72f0292`](https://github.com/uozi-tech/admin-kit/commit/72f02925ae23559bf73f51d66279c7f047c35438) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor(curd): adjust search actions layout

## 4.9.4

### Patch Changes

- [`b76fd56`](https://github.com/uozi-tech/admin-kit/commit/b76fd560524bcdd55cd8424a57bf90cdc82276e3) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): hidden column issue

## 4.9.3

### Patch Changes

- [`3ba2061`](https://github.com/uozi-tech/admin-kit/commit/3ba20615d7fbb6dde30d8f273b5a4ac74a0f588e) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): store key issue for column settings

## 4.9.2

### Patch Changes

- [`2f82a48`](https://github.com/uozi-tech/admin-kit/commit/2f82a4825b410092770096dae8a3a9ae60616e92) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): column visibility issue

## 4.9.1

### Patch Changes

- [`16e5723`](https://github.com/uozi-tech/admin-kit/commit/16e57232a99ae63db08cb0c9fe04b4e8fe211648) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): column visibility issue and column status store issue

## 4.9.0

### Minor Changes

- [`b128d49`](https://github.com/uozi-tech/admin-kit/commit/b128d49f6b4c6e51f951368ecb83a07a60d81174) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [StdTable] add refresh button

- [`4042fb1`](https://github.com/uozi-tech/admin-kit/commit/4042fb17f56c13f6aa3642fcc7d0fa4203450fe4) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add modal mode for confirm deletion(close #395)

## 4.8.0

### Minor Changes

- [`32a12be`](https://github.com/uozi-tech/admin-kit/commit/32a12be07bbf35b263f07eabb34207d0a80aead4) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [StdTable] add column settings

## 4.7.4

### Patch Changes

- [`ef93671`](https://github.com/uozi-tech/admin-kit/commit/ef9367161f8e91232615c89e58a2abed71cc5354) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add dropUnpreloadable option to filter non-preloadable options in selector

## 4.7.3

### Patch Changes

- [`848ec89`](https://github.com/uozi-tech/admin-kit/commit/848ec89bc366e471d8052b254f1e6494aa3a4f93) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selector] optimize preloading order of selected rows

## 4.7.2

### Patch Changes

- [`01790b9`](https://github.com/uozi-tech/admin-kit/commit/01790b95f4e561f68192c6a7503efa46f1bea3f1) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [form] disable linkage on search mode

## 4.7.1

### Patch Changes

- [`d0a0d6e`](https://github.com/uozi-tech/admin-kit/commit/d0a0d6e6329828fe4de333a19d4850238ea73c42) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [form] incorrect watcher for linkage deps

## 4.7.0

### Minor Changes

- [`2c7e084`](https://github.com/uozi-tech/admin-kit/commit/2c7e08454c145a1723c0cbd90433de498afb8fc1) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [form] add linkage

## 4.6.1

### Patch Changes

- [`11c7b4d`](https://github.com/uozi-tech/admin-kit/commit/11c7b4debb9b590d36aaf479802fcde765728306) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(StdSelector): update preloadIds to use dynamic valueKey for API call

## 4.6.0

### Minor Changes

- [`530b1ca`](https://github.com/uozi-tech/admin-kit/commit/530b1caf18701588f5d936faad7f659f8fab14d6) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add auto-complete component and update form handling

## 4.5.12

### Patch Changes

- [`774abc1`](https://github.com/uozi-tech/admin-kit/commit/774abc1c3b1d1e9a4cf638676177bb9b8619777d) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrect params passing

## 4.5.11

### Patch Changes

- [`42fa8c6`](https://github.com/uozi-tech/admin-kit/commit/42fa8c66d8fc38b023727b89bbc0579237ef26ba) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrect params passing

## 4.5.10

### Patch Changes

- [`0e8a849`](https://github.com/uozi-tech/admin-kit/commit/0e8a849b3c6ecf2fd704bec790b56748a498bfe4) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): add overwriteParams for StdDetail

## 4.5.9

### Patch Changes

- [`ec7acbe`](https://github.com/uozi-tech/admin-kit/commit/ec7acbe4cee831e479505fa7238a9675079c712a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): duplicated item-detail request on view action

## 4.5.8

### Patch Changes

- [`3d5d35a`](https://github.com/uozi-tech/admin-kit/commit/3d5d35a9570f628d36e799d25cb2fb2726e9c5f6) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): slot data type issue

## 4.5.7

### Patch Changes

- [`272bdfc`](https://github.com/uozi-tech/admin-kit/commit/272bdfca3bc06db227ac51bbd87184707eb21be7) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): issue of router updating and form resetting

## 4.5.6

### Patch Changes

- [`40adee2`](https://github.com/uozi-tech/admin-kit/commit/40adee2f2a7427d82d8f6a532d1932b4e6453ee5) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): type error from ant-design-vue

## 4.5.5

### Patch Changes

- [`0c06b04`](https://github.com/uozi-tech/admin-kit/commit/0c06b0439a0a1705d30de934b5cd1979e65b5ce4) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(vite.config): update dts plugin configuration to set rollupTypes to false

## 4.5.4

### Patch Changes

- [`51a58cb`](https://github.com/uozi-tech/admin-kit/commit/51a58cbb7c9aee902bed2bb566b6f61c72c8bbe8) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(package): add "types" field to package.json for type definitions

## 4.5.3

### Patch Changes

- [`ed14d7e`](https://github.com/uozi-tech/admin-kit/commit/ed14d7e203751bfa92ea9edd4f77045f1c475aa6) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selector] improve internal state management to prevent infinite loop during init

## 4.5.2

### Patch Changes

- [`91f1a6e`](https://github.com/uozi-tech/admin-kit/commit/91f1a6e731787bcadc11d8e5116d09c18aaa2be0) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selector] add internal state management for selected rows

## 4.5.1

### Patch Changes

- [`13a6ec0`](https://github.com/uozi-tech/admin-kit/commit/13a6ec0a2c59d399b6bcd6c71f58ec7f5bcb7b5c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdDetail to use watchEffect for record fetching and improve condition checks

## 4.5.0

### Minor Changes

- [`af080d1`](https://github.com/uozi-tech/admin-kit/commit/af080d15c0d987da8762ab74bdad9c7248cfeb42) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [StdDetail] support auto get and save data

## 4.4.0

### Minor Changes

- [`494abb2`](https://github.com/uozi-tech/admin-kit/commit/494abb28e4d16e436356c4e15d2e87637e5d55aa) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): enhance StdDetail, support edit mode

## 4.3.19

### Patch Changes

- [`119626a`](https://github.com/uozi-tech/admin-kit/commit/119626a89a98313004208fab4b49d3198769d0ad) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): add default row-key attribute to StdTable component for improved data handling

## 4.3.18

### Patch Changes

- [`fdb0809`](https://github.com/uozi-tech/admin-kit/commit/fdb08094273887ea100c228207cbef4f449ed607) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): change selectedRows to use defineModel

## 4.3.17

### Patch Changes

- [`d8c1a66`](https://github.com/uozi-tech/admin-kit/commit/d8c1a66e48660fc6ebeafd6532ff3d5e2a0d1650) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): increase drag icon column width from 40 to 80 for better visibility

## 4.3.16

### Patch Changes

- [`915c0ea`](https://github.com/uozi-tech/admin-kit/commit/915c0ea3bd40ec52547a2c7dcb39bcaaa2307594) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): correct condition for trash button visibility to require both delete and trash permissions

## 4.3.15

### Patch Changes

- [`2d3c286`](https://github.com/uozi-tech/admin-kit/commit/2d3c286a754f3e98b0a2eb58bd7f6cdea612ad40) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): update condition for trash button visibility to include delete permission

## 4.3.14

### Patch Changes

- [`8d6c93c`](https://github.com/uozi-tech/admin-kit/commit/8d6c93c8a4d73f2f29feb3f469bfc42f33854557) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): enhance handleAdd to accept preset data for modal and expose it

## 4.3.13

### Patch Changes

- [`8d77013`](https://github.com/uozi-tech/admin-kit/commit/8d77013795ead49d0d86ab28e6828b9ba261b7ff) Thanks [@0xJacky](https://github.com/0xJacky)! - chore: update deps

## 4.3.12

### Patch Changes

- [`3738bbb`](https://github.com/uozi-tech/admin-kit/commit/3738bbb6b78e1d34443cb4f36b873ef149a2d21c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): typedef issue

## 4.3.11

### Patch Changes

- [`d323270`](https://github.com/uozi-tech/admin-kit/commit/d32327060df8487cf1050daad1350f7dd2591ce3) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd ): not react lang changing

## 4.3.10

### Patch Changes

- [`9ccae7c`](https://github.com/uozi-tech/admin-kit/commit/9ccae7cc712ea02c1fc640f3835af31908fe814b) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(std-table): reset pagination on search data change

## 4.3.9

### Patch Changes

- [`8967782`](https://github.com/uozi-tech/admin-kit/commit/8967782499f884b40476c7f101eeacd7b829737b) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): update onSave function to use itemDetail for saving

## 4.3.8

### Patch Changes

- [`6e74991`](https://github.com/uozi-tech/admin-kit/commit/6e74991645d0e6091a797da646b9e6abacb208ba) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): row selection merge logic

## 4.3.7

### Patch Changes

- [`b633144`](https://github.com/uozi-tech/admin-kit/commit/b633144f455dd4cdbec651d25a33dc38021b8b3d) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [StdSelector] issue of not clearing selected rows after confirmation

## 4.3.6

### Patch Changes

- [`233a6b0`](https://github.com/uozi-tech/admin-kit/commit/233a6b0f49ba78ce1b014849681dee8030164733) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrect selected rows

## 4.3.5

### Patch Changes

- [`b74ddda`](https://github.com/uozi-tech/admin-kit/commit/b74ddda4a9d0ed7bd2f275484414f2f0697667e0) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): update row selection handling in StdTable component

## 4.3.4

### Patch Changes

- [`7be8511`](https://github.com/uozi-tech/admin-kit/commit/7be85111b917cc7b26e2de65f76b7ba1fd67a238) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): form item logic of display

## 4.3.3

### Patch Changes

- [`79d9612`](https://github.com/uozi-tech/admin-kit/commit/79d96124d0adbce1899c7a29babf558b6f526b8a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): hiddenInAdd and hiddenInEdit do not take effect

## 4.3.2

### Patch Changes

- [`33d2c6b`](https://github.com/uozi-tech/admin-kit/commit/33d2c6b8de059eede9733b5d79d1cd562b076bfb) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): template root-elements more then one

- [`aa2f3ad`](https://github.com/uozi-tech/admin-kit/commit/aa2f3ad5d38a3fdce9904ab30fbbeda1e4867ccb) Thanks [@0xJacky](https://github.com/0xJacky)! - style(curd): add scoped styles to StdFormItem for minimum height adjustment

## 4.3.1

### Patch Changes

- [`0dcd233`](https://github.com/uozi-tech/admin-kit/commit/0dcd233664813dc12ce36569c423e2b0ab12d79b) Thanks [@0xJacky](https://github.com/0xJacky)! - fix: handleEdit function now checks for parent component's editItem handler before executing logic

## 4.3.0

### Minor Changes

- [`8316bbb`](https://github.com/uozi-tech/admin-kit/commit/8316bbbf75d24c33e2f7af863674bf5849a37ea9) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add std-pagination component

- [`9d125f6`](https://github.com/uozi-tech/admin-kit/commit/9d125f64b2a6819c9e8a62dbf93be86ba0e18e09) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add batch modity

## 4.2.0

### Minor Changes

- [`951d127`](https://github.com/uozi-tech/admin-kit/commit/951d12780d344e9ec4ea450e9148ad3bbefb9b02) Thanks [@akinoccc](https://github.com/akinoccc)! - feat: add search form extra render functionality to StdTable and related components

## 4.1.5

### Patch Changes

- [`efa0606`](https://github.com/uozi-tech/admin-kit/commit/efa06069b912b6231992309736f5bff1b92f3194) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: adjust pagination select width for better layout

## 4.1.4

### Patch Changes

- [`4fed024`](https://github.com/uozi-tech/admin-kit/commit/4fed024292fc5a59ed3c8bb1a74c646ea6be3e12) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(generateTranslations): change import statement to use 'with' syntax for JSON

## 4.1.3

### Patch Changes

- [`c4f79b8`](https://github.com/uozi-tech/admin-kit/commit/c4f79b899029258c03a27bcbb893124a1f173c9c) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(generateTranslations): update import statement to use JSON assertion

## 4.1.2

### Patch Changes

- [`f3b455c`](https://github.com/uozi-tech/admin-kit/commit/f3b455c36c610dd5efbb37cca19e0fb74e542bf1) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(package.json): correct path for generate-curd-translations script

## 4.1.1

### Patch Changes

- [`cd097ec`](https://github.com/uozi-tech/admin-kit/commit/cd097ec79b917a4e7cfc09c8f26170677dc8d2c4) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(package.json): update path for generate-curd-translations script

## 4.1.0

### Minor Changes

- [`0204bbd`](https://github.com/uozi-tech/admin-kit/commit/0204bbd24b61e70ae2444afd186d033f898f4c26) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add gen translations cli

## 4.0.2

### Patch Changes

- [`22ec652`](https://github.com/uozi-tech/admin-kit/commit/22ec65242f209f0c2a2a66c1be6c1ec67a423d04) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update StdSearch and StdTable components for improved reactivity and query handling

## 4.0.1

### Patch Changes

- [`2fd03c1`](https://github.com/uozi-tech/admin-kit/commit/2fd03c180dcdc456d50f600731c1c87496652119) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): reset search form and clear query parameters in StdTable component

## 4.0.0

### Major Changes

- [`47a3ca4`](https://github.com/uozi-tech/admin-kit/commit/47a3ca48f260bf42f8b1053148eccf7b2c039df0) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): enhance custom render function to support detail context in StdDetail component

## 3.19.1

### Patch Changes

- [`4ff75c3`](https://github.com/uozi-tech/admin-kit/commit/4ff75c3719d790f3e16e5a9eb63576c14a8dd0e2) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add form error handling and improve prop management

## 3.19.0

### Minor Changes

- [`cf74ffb`](https://github.com/uozi-tech/admin-kit/commit/cf74ffb09cbd1ae536d38500fdefe53db8b2bfaa) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): enhance form validation and error handling

- [`c3143c1`](https://github.com/uozi-tech/admin-kit/commit/c3143c19a553ac1dbb0130888795284baab3cefe) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add search functionality with configurable buttons

## 3.18.5

### Patch Changes

- [`88e6a14`](https://github.com/uozi-tech/admin-kit/commit/88e6a1436fc374140bdad839cac5a1a21651e372) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): unexpected change for column's dataIndex

## 3.18.4

### Patch Changes

- [`c070e84`](https://github.com/uozi-tech/admin-kit/commit/c070e84d992847999b9a49a95d873d9f746c1c86) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(StdSelector): update removeValue function to handle radio selection type

## 3.18.3

### Patch Changes

- [`0e4aa9b`](https://github.com/uozi-tech/admin-kit/commit/0e4aa9bddabcb4dd957bb0efff24be9b90d81a7e) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [table] change hideOnSinglePage to false

## 3.18.2

### Patch Changes

- [`8233120`](https://github.com/uozi-tech/admin-kit/commit/8233120d975be9e7cab136c893470af2bda66fea) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): rename props variable to improve clarity in StdDatePicker component

- [`ce66934`](https://github.com/uozi-tech/admin-kit/commit/ce6693467b80ff57e6226a9f97aeee78aefdc5b2) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update variable name from props to p for consistency in StdRangePicker component

## 3.18.1

### Patch Changes

- [`40867d2`](https://github.com/uozi-tech/admin-kit/commit/40867d21b3122fd65cdf8b718626e5b53bd0d1e4) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): search form layout

## 3.18.0

### Minor Changes

- [`0baa8ff`](https://github.com/uozi-tech/admin-kit/commit/0baa8ff8685c049bec8bd251fcb44211994579f6) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add formRowProps to StdForm and StdCurd for enhanced layout customization

- [`600aaed`](https://github.com/uozi-tech/admin-kit/commit/600aaed94c06ad6f9a367d7dc400f884b2a5a7a8) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): enhance form and detail components with additional props for better customization layout

## 3.17.2

### Patch Changes

- [`7c5d2c2`](https://github.com/uozi-tech/admin-kit/commit/7c5d2c22058672196ea1d31378ba5d59b4f20d84) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): update parameter name from 'permanently' to 'permanent' in StdCurd component API call

## 3.17.1

### Patch Changes

- [`db8a82c`](https://github.com/uozi-tech/admin-kit/commit/db8a82ccf312c8a305cb7b86b95930b5eb1e46a1) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): not pass slot props in StdCurd component

## 3.17.0

### Minor Changes

- [`54c6783`](https://github.com/uozi-tech/admin-kit/commit/54c6783b8495c05113c04673a042e53effa757d1) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add createCosyCurd and createCosyProCurd

## 3.16.0

### Minor Changes

- [`60dcd19`](https://github.com/uozi-tech/admin-kit/commit/60dcd196ea397d3c3cbdb7648398b3cd4d08b98f) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): update config for pagination and support params and response map

## 3.15.0

### Minor Changes

- [`f23f312`](https://github.com/uozi-tech/admin-kit/commit/f23f3122bf1f2a18ca7fb7b9861318466c7b4b74) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-selector] support custom row selection config

## 3.14.2

### Patch Changes

- [`914aa3b`](https://github.com/uozi-tech/admin-kit/commit/914aa3b485d6c373e7315cb60693f329a30befa9) Thanks [@0xJacky](https://github.com/0xJacky)! - refactor(StdFormItem): extract form error messages into a reusable function

## 3.14.1

### Patch Changes

- [`f04b92d`](https://github.com/uozi-tech/admin-kit/commit/f04b92dca87d1c93ccfbde58182c1da8ae7e0480) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(index): export StdFormItem component in index file

## 3.14.0

### Minor Changes

- [`566b08e`](https://github.com/uozi-tech/admin-kit/commit/566b08eb9b5d0c4936c1e8bb5187590de62cc139) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(StdFormItem): add StdFormItem component with validation and error handling

## 3.13.2

### Patch Changes

- [`ed5538b`](https://github.com/uozi-tech/admin-kit/commit/ed5538b0a46586f9b360392bf781b0d0c6e9a6f7) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-selector] cannot search

## 3.13.1

### Patch Changes

- [`0faca2b`](https://github.com/uozi-tech/admin-kit/commit/0faca2b7bc5d8c9d1ac6bd889c508d5533950a66) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selector] omit zero string

## 3.13.0

### Minor Changes

- [`f28ce9e`](https://github.com/uozi-tech/admin-kit/commit/f28ce9e8cc349dff45398e3efe5791642812f2aa) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [selector] add config for omit zero string

## 3.12.0

### Minor Changes

- [`64ce34b`](https://github.com/uozi-tech/admin-kit/commit/64ce34bc8aeaa74c061963fc949bbd6bfbd8cf8e) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add upload controller

## 3.11.1

### Patch Changes

- [`06cd0b2`](https://github.com/uozi-tech/admin-kit/commit/06cd0b2c45d57159080caea13d1c434717604348) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): form default value bug

- [`5b0f480`](https://github.com/uozi-tech/admin-kit/commit/5b0f48084e035a619ae00cbf1ce3dc8310efa7f1) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): selector layer index

## 3.11.0

### Minor Changes

- [`4db6779`](https://github.com/uozi-tech/admin-kit/commit/4db67791dd240efc481e8e2283da199a671f5500) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add overwrite params to `cud`

- [`6411319`](https://github.com/uozi-tech/admin-kit/commit/6411319f15213244dea8502dc233364ab39cc6cc) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): expose table data of std table

## 3.10.3

### Patch Changes

- [`c71cd19`](https://github.com/uozi-tech/admin-kit/commit/c71cd19ab6520b98322f2d6fb67d379d124e757b) Thanks [@0xJacky](https://github.com/0xJacky)! - chore: update verison

## 3.10.2

### Patch Changes

- [`c9ac3ee`](https://github.com/uozi-tech/admin-kit/commit/c9ac3ee4deb4664d4af9902d9e5fc1def221f6a4) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): list action style

## 3.10.1

### Patch Changes

- [`1580bbd`](https://github.com/uozi-tech/admin-kit/commit/1580bbd3ae7ba8809b65010dad0efa8a22620615) Thanks [@0xJacky](https://github.com/0xJacky)! - refactor(form): update StdTextarea component to use TextareaConfig type

## 3.10.0

### Minor Changes

- [`7863031`](https://github.com/uozi-tech/admin-kit/commit/7863031fd0237708fe00d49ac776bb043ff8cd84) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(std-curd): add slots for before and after form

## 3.9.3

### Patch Changes

- [`bd2a3e9`](https://github.com/uozi-tech/admin-kit/commit/bd2a3e9ddb6f9af36d1cca41eb4aa86cbe20a47b) Thanks [@0xJacky](https://github.com/0xJacky)! - enhance(i18n): disable legacy mode

## 3.9.2

### Patch Changes

- [`80f76a4`](https://github.com/uozi-tech/admin-kit/commit/80f76a42858bc8d6ad9d6e8e273f540ee4486897) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selecctor] preload issue

## 3.9.1

### Patch Changes

- [`895c42a`](https://github.com/uozi-tech/admin-kit/commit/895c42a4478a5770ba2c3f06710cd6aac641e4fc) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): typedef error

## 3.9.0

### Minor Changes

- [`1db8968`](https://github.com/uozi-tech/admin-kit/commit/1db8968a5689f5efc747cb626c2a374f91263163) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-form] add default value support

### Patch Changes

- [`f6bfb0a`](https://github.com/uozi-tech/admin-kit/commit/f6bfb0ae6b41aff300357477360c7765194c50ed) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-select] select popover layer issue

- [`6f1026a`](https://github.com/uozi-tech/admin-kit/commit/6f1026a28b46b2813709c8e777df443d2b14cec8) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-form] switch cannot reactive change

- [`2bf1853`](https://github.com/uozi-tech/admin-kit/commit/2bf185320dae491c88acb80a884fb995b8026503) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-selector] duplicated request

- [`7e19313`](https://github.com/uozi-tech/admin-kit/commit/7e19313db319e1cbb44c65765238aa79ba4de003) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-table] incorrect pagination updated from router

- [`bbdb2b8`](https://github.com/uozi-tech/admin-kit/commit/bbdb2b81429bd210892197fe75ecdf58089ced8e) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-table] drag issue

## 3.8.0

### Minor Changes

- [`6779e31`](https://github.com/uozi-tech/admin-kit/commit/6779e3148c5684bfc810a2850c85d8e95c709fdc) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-selector] support control selector visibility

### Patch Changes

- [`f22a5a9`](https://github.com/uozi-tech/admin-kit/commit/f22a5a9068cb9a44684e4d54709de3746ebca2a8) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-form] form data lose reactive

## 3.7.9

### Patch Changes

- [`7f82491`](https://github.com/uozi-tech/admin-kit/commit/7f824918b8dad1c86240309964e64e740dc020c8) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): pagination does not update when data is zero

## 3.7.8

### Patch Changes

- [`a8d97cf`](https://github.com/uozi-tech/admin-kit/commit/a8d97cfb76b2253f588a5a3efb6a9191abda578e) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): missing default value of `rowKey`

## 3.7.7

### Patch Changes

- [`68e1b8e`](https://github.com/uozi-tech/admin-kit/commit/68e1b8e42443799b8ec8272986a0cb9435fded44) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): maximum call stack size exceeded

## 3.7.6

### Patch Changes

- [`3a993b4`](https://github.com/uozi-tech/admin-kit/commit/3a993b47e11ef6f23392e3a3725453bf49004fbd) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): does not export selected rows and rows key

## 3.7.5

### Patch Changes

- [`19e0e31`](https://github.com/uozi-tech/admin-kit/commit/19e0e31c82aabd2e0455f9694853e21e013cf6ae) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): cannot show form on `add` mode

## 3.7.4

### Patch Changes

- [`e3ac490`](https://github.com/uozi-tech/admin-kit/commit/e3ac490fe5207aecef2b30ce5409f35ed474202a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): pagination field name not sync on request params

## 3.7.3

### Patch Changes

- [`81c6a52`](https://github.com/uozi-tech/admin-kit/commit/81c6a52095e094368338509ec9fde0dd01b78cfb) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrect mode on clicking `view`

## 3.7.2

### Patch Changes

- [`01c62f0`](https://github.com/uozi-tech/admin-kit/commit/01c62f08f1eb40bb584b1bbfc8264b1cb09fd753) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): hidden label take effect in detail

- [`0dbbc14`](https://github.com/uozi-tech/admin-kit/commit/0dbbc1407bbc5788d2e12a99cd1865591857ee4c) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrect modal title in detail

## 3.7.1

### Patch Changes

- [`6b87238`](https://github.com/uozi-tech/admin-kit/commit/6b8723835ee83c30d4e62e9d336eb2dd7f2ba363) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [datetime-picker] fail to change if the value is undefined

## 3.7.0

### Minor Changes

- [#101](https://github.com/uozi-tech/admin-kit/pull/101) [`8642e33`](https://github.com/uozi-tech/admin-kit/commit/8642e337f531551b2ff01e5064b15f31e1aa569f) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): add timestamp config for date(datetime) pickers

## 3.6.1

### Patch Changes

- [`c9bc2b1`](https://github.com/uozi-tech/admin-kit/commit/c9bc2b1fe82483bc1ea82c658eba1cac66bde426) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): incorrectly render with labels

## 3.6.0

### Minor Changes

- [`4a02018`](https://github.com/uozi-tech/admin-kit/commit/4a020187976d4f7709180190d9f8023fdcc2dbb0) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add slots of `beforeSearch` and `beforeTable`

- [`0f596f6`](https://github.com/uozi-tech/admin-kit/commit/0f596f679abe50efd5f1060031ec2d68c677d176) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): support hide card header, title and extra actions

### Patch Changes

- [`810b07f`](https://github.com/uozi-tech/admin-kit/commit/810b07f7b50248d83c1e644104b353814c2936ee) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [std-selector] add selectedRecords event

## 3.5.1

### Patch Changes

- [`6e87acf`](https://github.com/uozi-tech/admin-kit/commit/6e87acfda76c43354c05fe68d35fc772b4846c35) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): search params not consistent with router query

## 3.5.0

### Minor Changes

- [`57fb4dc`](https://github.com/uozi-tech/admin-kit/commit/57fb4dcc6b1fd3b0b5fa5c54f486a0ec0bfbdf02) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [table] row draggable

### Patch Changes

- [`46087b4`](https://github.com/uozi-tech/admin-kit/commit/46087b47a30ef3c72d6d72ef0ddb3e8a5fd0e3ce) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): config typedef issus of pagination

## 3.4.3

### Patch Changes

- [`b56b20f`](https://github.com/uozi-tech/admin-kit/commit/b56b20fbce5ed0798f7bc785e6f14aa302d967c1) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): expose table refresh method

## 3.4.2

### Patch Changes

- [`86d926f`](https://github.com/uozi-tech/admin-kit/commit/86d926fa4b5af87ee931cac15d1add717955a47a) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): expose table refresh method

## 3.4.1

### Patch Changes

- [`f210fc0`](https://github.com/uozi-tech/admin-kit/commit/f210fc0a49ff67bf7b642446ca1934a3965cc3a3) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): `overwrite-params` not react changes

- [`6224524`](https://github.com/uozi-tech/admin-kit/commit/62245244c8590e029f63d04a7bdf491d67e70e46) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): `overwrite-params` not take effect

## 3.4.0

### Minor Changes

- [`066a13e`](https://github.com/uozi-tech/admin-kit/commit/066a13e8b9c7e6bc5e8fba06f5aadd60a179d6b6) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): support config pagination path

## 3.3.1

### Patch Changes

- [`d94b938`](https://github.com/uozi-tech/admin-kit/commit/d94b938aa27d8d2296a07673e5400bd42b01cca3) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): placeholder issue

## 3.3.0

### Minor Changes

- [#80](https://github.com/uozi-tech/admin-kit/pull/80) [`14e097a`](https://github.com/uozi-tech/admin-kit/commit/14e097ad1e9e91768c312feb5306d2ba7d7da066) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-selector] add placeholder

- [#81](https://github.com/uozi-tech/admin-kit/pull/81) [`fb5073e`](https://github.com/uozi-tech/admin-kit/commit/fb5073ec2145b2cf37750f1092f55645866455dc) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [i18n] support change translations by user

- [#80](https://github.com/uozi-tech/admin-kit/pull/80) [`fbcb943`](https://github.com/uozi-tech/admin-kit/commit/fbcb943e8108274905362104cf758024ff7c9f07) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-table] conditionally render reset button

### Patch Changes

- [#81](https://github.com/uozi-tech/admin-kit/pull/81) [`4b812b5`](https://github.com/uozi-tech/admin-kit/commit/4b812b5c55ced15849f90e967ea99caac973b4e0) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): i18n text not react language changed

## 3.2.12

### Patch Changes

- [`7fd41db`](https://github.com/uozi-tech/admin-kit/commit/7fd41dbcef34a6e9ab6f5f428b65a70d207d0a3a) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [curd] add disable view prop

## 3.2.11

### Patch Changes

- [`6685dda`](https://github.com/uozi-tech/admin-kit/commit/6685ddaf27ead3f4fd98134930939cd15a788db0) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [table] add disable view prop

## 3.2.10

### Patch Changes

- [`3f613e3`](https://github.com/uozi-tech/admin-kit/commit/3f613e338a17857dcdcd6d3842177843e0a59e9c) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [select] set min width to 180px

## 3.2.9

### Patch Changes

- [`af1204e`](https://github.com/uozi-tech/admin-kit/commit/af1204ef9e3db63acf10a0571482e6d4ae7d3b50) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [selector] preload selected row from server

## 3.2.8

### Patch Changes

- [`5f195eb`](https://github.com/uozi-tech/admin-kit/commit/5f195ebeaf13d1fe3251b0f7704255ded5307f16) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [selector] preload selected row from server; press OK then submit the selected value #72

## 3.2.7

### Patch Changes

- [`a21d224`](https://github.com/uozi-tech/admin-kit/commit/a21d2245917381da1c7071b992e583dbabee31bd) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [selector] add label render prop

## 3.2.6

### Patch Changes

- [`646895f`](https://github.com/uozi-tech/admin-kit/commit/646895f0a254b7a26beafdeade0d052e60b2a302) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [datepicker] clone2.weekday is not a function

## 3.2.5

### Patch Changes

- [`030116c`](https://github.com/uozi-tech/admin-kit/commit/030116ca2caa5879815d263269608d6558f9e0a0) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [datepicker] parse unix time

## 3.2.4

### Patch Changes

- [`c7b18b1`](https://github.com/uozi-tech/admin-kit/commit/c7b18b143d568728c824c00502f46454c110b241) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [datepicker] use unix time

## 3.2.3

### Patch Changes

- [`d14e5e9`](https://github.com/uozi-tech/admin-kit/commit/d14e5e971e023ac7e3d9f80e2e72b334edfad615) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [std-selector] add overwrite params

## 3.2.2

### Patch Changes

- [`58ce884`](https://github.com/uozi-tech/admin-kit/commit/58ce884e74f8676c257379be1ac964be607050c5) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [std-selector] disbled the selector if needed

## 3.2.1

### Patch Changes

- [`eef0673`](https://github.com/uozi-tech/admin-kit/commit/eef0673adb591988ce2a1f92b1b3d3dc90fcb190) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(curd): [std-selector] disabled option for selector

## 3.2.0

### Minor Changes

- [`8f8e4dd`](https://github.com/uozi-tech/admin-kit/commit/8f8e4dd0ee030747f40954361160376c33892a2d) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): export all form components

## 3.1.0

### Minor Changes

- [`f01e26d`](https://github.com/uozi-tech/admin-kit/commit/f01e26d004e878df4e00e514fb605978dff74b7f) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): export utils function

## 3.0.1

### Patch Changes

- [`286d06b`](https://github.com/uozi-tech/admin-kit/commit/286d06beda8d4ffdc7b573e25eef282033691eee) Thanks [@akinoccc](https://github.com/akinoccc)! - build: ignore not needed files

## 3.0.0

### Major Changes

- [`5f8b586`](https://github.com/uozi-tech/admin-kit/commit/5f8b5868f310ad2b5fbb41ea4e8dd77f4f66f889) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor(curd): [std-table] rename `api` to `getListApi`

- [`5d6e36a`](https://github.com/uozi-tech/admin-kit/commit/5d6e36a9b84afa712b2505d821e2f7022d661d47) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor(curd): [selector] rename `rowKey` and `api` to `valueKey` and `getListApi`

### Minor Changes

- [`a3fb3b3`](https://github.com/uozi-tech/admin-kit/commit/a3fb3b3d3baad5dace9cd6b8f2d0f516366f92ad) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add `checkbox group` and remove `checkbox`

- [`ec22bd1`](https://github.com/uozi-tech/admin-kit/commit/ec22bd1a085b828bfe3f7823628a136a78841e22) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [std-form] add event of `validate`

- [`91d4a13`](https://github.com/uozi-tech/admin-kit/commit/91d4a134a74239835fb9981ac1214e8f7e4f8855) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): [password] add prop of `maxLength` for generated psw

- [`57dcb01`](https://github.com/uozi-tech/admin-kit/commit/57dcb011240249575cacf14691eb0473bfa94acd) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add plugin to add global config of `responseFormat` and `requestFormat`

- [`3ea1d31`](https://github.com/uozi-tech/admin-kit/commit/3ea1d3163457b8af91a2c6c62be6ac4c9176cd82) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add `radio group`

### Patch Changes

- [`3d1c5e9`](https://github.com/uozi-tech/admin-kit/commit/3d1c5e9b8bfbc76bd53f3c1283af26b799017c5a) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [checkbox-group] incorrect key name of type config

- [`5578ed0`](https://github.com/uozi-tech/admin-kit/commit/5578ed00abb4156efbac8f862a759fd990e65e35) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [std-table] incorrectly transform response

- [`fda13ae`](https://github.com/uozi-tech/admin-kit/commit/fda13ae50bc2455ac1edc507ad3847f847af05a9) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [config] change default config

- [`8dc416c`](https://github.com/uozi-tech/admin-kit/commit/8dc416c1a9eee6729c97b37254dd85e84df7fcff) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): [controls] incorrect typedef

## 2.1.0

### Minor Changes

- [#52](https://github.com/uozi-tech/admin-kit/pull/52) [`cf3a2c4`](https://github.com/uozi-tech/admin-kit/commit/cf3a2c45923fc619f17492f0cea9c7dc7ac906d6) Thanks [@akinoccc](https://github.com/akinoccc)! - feat(curd): add global config

### Patch Changes

- [#52](https://github.com/uozi-tech/admin-kit/pull/52) [`57d3cba`](https://github.com/uozi-tech/admin-kit/commit/57d3cba9ff75dbbfd02be0562271c92c0967fc19) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(curd): curd api type def

## 2.0.0

### Major Changes

- [#50](https://github.com/uozi-tech/admin-kit/pull/50) [`3f92dbd`](https://github.com/uozi-tech/admin-kit/commit/3f92dbd39342ac316f995e6706f3555b8f6ef816) Thanks [@thahao](https://github.com/thahao)! - fix: update API method names in StdCurd component

## 1.2.3

### Patch Changes

- [`da16617`](https://github.com/uozi-tech/admin-kit/commit/da1661701dcd65374cde2fd7b59e82c4edd87cdc) Thanks [@0xJacky](https://github.com/0xJacky)! - fix: pagination

## 1.2.2

### Patch Changes

- [`edf45e8`](https://github.com/uozi-tech/admin-kit/commit/edf45e8d68bf22d5fe1417e1d2f624ce2f42416d) Thanks [@0xJacky](https://github.com/0xJacky)! - fix(request): [axios] set override request config

## 1.2.1

### Patch Changes

- [#44](https://github.com/uozi-tech/admin-kit/pull/44) [`b113e40`](https://github.com/uozi-tech/admin-kit/commit/b113e407967f668273e485f4e63cec03ecdbb5b1) Thanks [@0xJacky](https://github.com/0xJacky)! - chore: update theme type

## 1.2.0

### Minor Changes

- [#41](https://github.com/uozi-tech/admin-kit/pull/41) [`d40160e`](https://github.com/uozi-tech/admin-kit/commit/d40160edfdce9c56fdd382ae459640e1c47323fc) Thanks [@0xJacky](https://github.com/0xJacky)! - feat(curd): [std-curd] expose refresh method

## 1.1.1

### Patch Changes

- [`8e62419`](https://github.com/uozi-tech/admin-kit/commit/8e624198e974ca164c2de09dd2ad0c120c4727ef) Thanks [@akinoccc](https://github.com/akinoccc)! - incorrectly export vue components

## 1.1.0

### Minor Changes

- [`7f467af`](https://github.com/uozi-tech/admin-kit/commit/7f467af54fe975e47228483b12e52d5a2cf3b201) Thanks [@akinoccc](https://github.com/akinoccc)! - [renderer] add `hiddenText`

## 1.0.1

### Patch Changes

- [#34](https://github.com/uozi-tech/admin-kit/pull/34) [`6e99ee8`](https://github.com/uozi-tech/admin-kit/commit/6e99ee8fa880c9685e2b61f22b56952c28924094) Thanks [@akinoccc](https://github.com/akinoccc)! - incorrectly react the page changed

## 1.0.0

### Major Changes

- [#28](https://github.com/uozi-tech/admin-kit/pull/28) [`4bdd974`](https://github.com/uozi-tech/admin-kit/commit/4bdd97411431ff4df2cc3b0db77727bed0a07f20) Thanks [@akinoccc](https://github.com/akinoccc)! - refactor: rename curd api key

### Patch Changes

- [#28](https://github.com/uozi-tech/admin-kit/pull/28) [`f897ba8`](https://github.com/uozi-tech/admin-kit/commit/f897ba8102e0ba7e5175327c0922e59a627232eb) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: [switch] v-model warning

- [#28](https://github.com/uozi-tech/admin-kit/pull/28) [`9706e81`](https://github.com/uozi-tech/admin-kit/commit/9706e81c4df0d1c59d22427f017c89b18ef95476) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: incorrect emit event name

## 0.0.5

### Patch Changes

- [#26](https://github.com/uozi-tech/admin-kit/pull/26) [`62161a8`](https://github.com/uozi-tech/admin-kit/commit/62161a86c65bf5cfe7e2c56b00a398d2e210f445) Thanks [@akinoccc](https://github.com/akinoccc)! - fix(context): ant design components context cannot sync

## 0.0.4

### Patch Changes

- [`c27e25e`](https://github.com/uozi-tech/admin-kit/commit/c27e25e4ece664d84483d9e8278bbc7f56683fea) Thanks [@akinoccc](https://github.com/akinoccc)! - fix: missing imports

## 0.0.3

### Patch Changes

- [`9d9f1d2`](https://github.com/uozi-tech/admin-kit/commit/9d9f1d29b0a5be1f2277a17a342c2f556a061e84) Thanks [@akinoccc](https://github.com/akinoccc)! - publish sourch code directly

## 0.0.2

### Patch Changes

- [#12](https://github.com/uozi-tech/admin-kit/pull/12) [`f347f08`](https://github.com/uozi-tech/admin-kit/commit/f347f083625f2c0ade7551b5d0bbfbf2f0f959c1) Thanks [@akinoccc](https://github.com/akinoccc)! - upgrade `shared-config`

## 0.0.1

### Patch Changes

- [`1b00d76`](https://github.com/uozi-tech/admin-kit/commit/1b00d7606521619cf5ca9871a44269430ca52f2f) Thanks [@akinoccc](https://github.com/akinoccc)! - First release
