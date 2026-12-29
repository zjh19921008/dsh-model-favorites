# Star Models · 常用模型收藏

收藏常用的模型，并在模型选择器中置顶显示。

## 中文备注

- **与官方模型选择器的关系**：本插件通过公开 Slot（`conversation.input.model`）接管输入框的模型选择器，依赖官方客户端组件 `dsh-client-ui-model-selection`；禁用插件即恢复官方模型选择器，收藏数据仍留在浏览器里。
- **套餐名提示**：悬停已收藏的模型会显示它所属的套餐：`DeepSeek 账号`、`MiniMax Plan`、`OpenCode Go`、`千问 Token Plan`；未收藏的模型只显示模型名。
- **数据与隐私**：收藏列表只写入当前浏览器的 `localStorage`（键：`dsh-star-models/v1`），不上传、不写会话日志、不修改模型配置、不新增网络请求。
- **已知限制**：启用期间模型菜单不渲染其他插件对 `conversation.input.model.label` / `conversation.input.model.options` 子 Slot 的贡献（例如 agent-team 的团队模式开关行）——Slot registry 规定一个子 Slot key 只能被一个 entry 声明，声明权归官方模型选择器。禁用本插件后立即恢复官方模型菜单。

插件详情页另有完整说明：`docs/DETAIL.zh.md`（中文）、`docs/DETAIL.md`（English）。

## 功能

- 在输入框的模型选择器里，每个模型右侧都有一个星标按钮。
- 点击星标即可收藏或取消收藏；已收藏的模型会出现在选择器最上方的「常用模型」分组中，所有会话生效。
- 收藏记录保存在当前浏览器的 `localStorage`（键：`dsh-star-models/v1`），不上传、不写会话日志、不修改模型配置。
- 点击模型本体仍然按原有方式切换模型；搜索、推理等级、加载失败提示等原有行为保持不变。
- 鼠标悬停在模型选项时，已收藏的模型会显示所属套餐名称：`DeepSeek 账号`、`MiniMax Plan`、`OpenCode Go`、`千问 Token Plan`；未收藏模型和其他供应商的模型只显示模型名。输入框上的模型按钮在当前模型已收藏时，提示同样带套餐名。
- 关闭插件后恢复系统原始的模型选择器（已保存的收藏数据保留在浏览器里，重新开启后继续使用）。

## 使用

### 从插件市场安装（推荐）

在 DSH 的插件市场（Plugin Market）中添加本仓库的市场索引作为自定义源：

```
https://raw.githubusercontent.com/zjh19921008/dsh-star-models/main/market/index.json
```

然后在市场中搜索并安装 dsh-star-models（当前版本 1.4.0，见 [Releases](https://github.com/zjh19921008/dsh-star-models/releases)）。若 raw.githubusercontent.com 无法访问，可改用 jsdelivr 镜像地址：

```
https://cdn.jsdelivr.net/gh/zjh19921008/dsh-star-models@main/market/index.json
```

安装后刷新页面，打开输入框的模型选择器即可看到星标。

### 本地安装

安装本目录为本地插件（Plugins → Add plugin 选择本目录，或由 `plugin_manager install_bundle` 安装），刷新页面后打开输入框的模型选择器即可看到星标。

## 参考与致谢

模型选择器的交互设计（模型旁的星标收藏 + 置顶「常用模型」分组）参考了 [OpenChamber](https://github.com/openchamber/openchamber) 的模型选择器（MIT 许可）。本插件代码为独立实现；本仓库与插件市场条目里的主页链接均指向本项目自己，不指向任何参考项目。

## 兼容性说明

本插件只通过公开的 Slot（`conversation.input.model`）和客户端服务（`modelDirectories`、`sessions`、`locale`）接入，不依赖任何 Harness Client 内部组件模块。若未来的 DSH 版本调整该 Slot 的 owner props 或服务契约，可能需要相应更新。

启用期间，本插件的模型菜单不渲染其他插件对 `conversation.input.model.label` / `conversation.input.model.options` 两个子 Slot 的贡献（例如 agent-team 的团队模式开关行）。原因：Slot registry 规定一个子 Slot key 只能被一个 entry 声明，声明权归官方模型选择器，本插件不能再声明（1.2.0 曾因此在启动时报 `already declared`）。禁用本插件后，官方模型菜单立即恢复。

## 套餐名称

提示里的套餐名由 `client.js` 顶部的 `PLAN_LABEL_KEYS` 决定：表的键是供应商（route）id，值是 `client.js` 中 `zh` / `en` 词典的键。改套餐名或新增套餐供应商时，改这张表和两个词典即可；不在表里的供应商不会在提示中追加任何后缀。当前映射：

| 供应商 id | 套餐名（中文） | 套餐名（英文） |
| --- | --- | --- |
| `deepseek-account` | DeepSeek 账号 | DeepSeek Account |
| `minimax-cn` | MiniMax Plan | MiniMax Plan |
| `opencode-go` | OpenCode Go | OpenCode Go |
| `qwen-token-plan-cn` | 千问 Token Plan | Qwen Token Plan |

## 数据与隐私

收藏列表仅存储在当前浏览器的 localStorage 中。若浏览器禁用本地存储，收藏仍在当前页面会话内有效，但刷新后会丢失。
