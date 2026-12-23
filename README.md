# dsh-ChatGPT-theme

把 DeepSeek Harness（DSH）Web GUI 改成 ChatGPT 桌面端观感的主题插件：黑白主色、安静的浅灰侧栏、扁平的新建对话行、白色圆角输入框配黑色发送按钮、浅灰用户气泡，以及配套的深色模式。

本插件只改外观，不改变任何模型、工具、会话或数据行为；关闭插件即可完整恢复宿主原样。

## 外观一览

| 部分 | 改成了什么 |
|---|---|
| 配色 | 走宿主 `ctx.theme.overrideTokens()`，重排中性色阶、文字、边框、按钮、气泡、代码块、菜单与状态色；浅色 / 深色自动跟随系统或设置切换 |
| 主色 | 从 DSH 蓝改为 ChatGPT 式黑白：发送按钮、开关、选中下划线、焦点环使用黑 / 白反色 |
| 侧栏 | `#f9f9f9`（深色 `#171717`）底色；新建对话变成无边框的扁平行；导航与会话行 36px、10px 圆角；选中态是低对比灰块 |
| 会话列表 | 隐藏相对时间戳，保留运行 / 待处理状态文字与置顶图标，让列表更接近 ChatGPT 的 Recents |
| 顶栏 | 去掉底部横线、收紧高度；会话标题和视图标签保留，选中项改用黑白主色 |
| 对话列 | 默认 768px 居中阅读宽度；用户手动拖过的宽度仍优先；输入框与正文列等宽 |
| 用户气泡 | 浅灰 `#f4f4f4`（深色 `#303030`）、24px 圆角、更舒展的内边距 |
| 输入框 | 28px 圆角白卡（深色 `#303030`）、1px 细描边、轻阴影和聚焦加深；`+` 变回无底色图标按钮；发送按钮黑 / 白反色圆形 |
| 代码 | 行内代码去边框、收紧圆角；代码块加细描边并与标题栏同底色；明暗两套 Shiki 语法色 |
| 浮层 | 菜单不透明、14px 圆角、柔和阴影；弹窗 20px 圆角；工具提示与 toast 使用中性黑白 |
| 设置 / 插件页 | 通过大面积令牌覆盖跟随同一套黑白配色，无需单独配置 |

## 安装与启用

本插件是 bundle，可以直接从 GitHub 仓库安装；发布到 npm 后也可以用包名安装。

1. 在 DSH 中打开 **插件**（或让 agent 调用 `plugin_manager`）。
2. 选择添加本地/远程插件，或直接用命令行安装 GitHub 仓库：

   ```bash
   dsh plugin --profile desktop add github:Chenhongbo01/dsh-chatgpt-theme
   ```

   npm 包发布后，也可用 `dsh plugin add dsh-chatgpt-theme`。
3. 若页面没有立即变化，刷新页面或重启 Desktop 应用。
4. 想恢复原样：在 **插件** 中关闭 `dsh-chatgpt-theme` 即可，无需删除包。显示标题仍为 `dsh-ChatGPT-theme`。

也可以在命令行使用 DSH CLI 安装本地目录（按实际 profile 名称调整）：

```bash
dsh plugin --profile desktop add ./dsh-ChatGPT-theme
```

## 兼容性

- 目标运行版本：DSH `0.3.0-rc.4`（`package.json` 的 `engines.dsh` 为 `^0.3.0-rc.4`）。
- 主题令牌层只依赖官方的 `ctx.theme.overrideTokens()` 与 `--dsw-*` 别名，宿主升级后即使结构选择器漂移，配色仍然生效。
- 结构层通过稳定的 `data-*` 钩子（`data-composer-card`、`data-message-bubble`、`data-conversation-content` 等）与本版本宿主的 CSS Module 类名组合定位；如果未来 DSH 改了这些类名，只有对应的形状细节会退回宿主默认，不会破坏功能。
- 仅作用于 Web GUI（Desktop 的 Web 视图）；TUI / headless 不受影响。

## 验证范围

- 已在 DSH `0.3.0-rc.4` 的 Desktop 窗口里实际安装并观察**浅色对话页**：侧栏、会话列表、顶栏、用户气泡、输入框和发送按钮按预期生效；启用/停用插件可正常切换令牌层与样式节点。
- 768px 默认列宽由样式规则控制；如果当前浏览器已经保存过手动拖动列宽，DSH 会继续使用用户宽度（本机实测即为此情况，768px 分支经过样式与宿主源码核对）。
- 图标已单独渲染确认；插件管理页里的图标行与详情页未打开确认。深色模式、菜单/弹窗/tooltip、代码块、设置页与插件管理页、折叠后的侧栏按源码和令牌逐项检查过对比度与选择器，但未逐页截图验证；如发现某个页面细节偏差，欢迎按具体选择器反馈。

## 实现说明

- `index.js`：Host 半边，只插入插件行，不执行任何逻辑。
- `client.js`：Client 半边，通过 `window.__ModuleLoader__.load` 注册：
  1. 用 `ctx.theme.overrideTokens('dsh-chatgpt-theme', TOKENS)` 叠加令牌层，明暗两态由宿主自动选择；
  2. 用 `ctx.effect` 插入 `<style id="dsh-chatgpt-theme-css">`，并在卸载时移除；
  3. 在 `<html>` 上维护 `data-dsh-chatgpt-theme` 作用域属性，所有结构样式都限定在其下。
- 不发送网络请求，不读取或上传任何会话内容，不修改 profile 文件，不持久化任何额外设置。
- 不替换品牌标志、不伪造 OpenAI / ChatGPT 商标，只复刻桌面端的布局语言与中性配色。

## 已知取舍

- 界面字体沿用宿主设置，不内置 ChatGPT 的私有 Söhne 字体；Windows 上会使用系统 UI 字体。
- 侧栏会隐藏会话的相对时间显示；运行状态、置顶与文件夹行保持原有功能。
- 如果用户手动拖动过对话列宽，DSH 会写入内联宽度并覆盖本主题的 768px 默认值，这是有意保留的用户优先行为。
- 其他主题插件也会通过 `ctx.theme.overrideTokens()` 叠加令牌；本插件安装较晚时位于上层，两层同时启用时以最后叠加者为准，建议只启用一个主题插件。
- npm 包名与建议的 GitHub 仓库名均为全小写 `dsh-chatgpt-theme`；display title 与本目录仍使用 `dsh-ChatGPT-theme`。安装时请以 package 名或目录路径为准。

## 许可

MIT。本项目与 OpenAI 无关联；"ChatGPT" 仅用于说明视觉风格。
