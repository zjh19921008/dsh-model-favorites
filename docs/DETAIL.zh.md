# 常用模型收藏（dsh-star-models）

在输入框的模型选择器里收藏常用模型，并把它们置顶显示在「常用模型」分组中。所有会话通用。

## 能做什么

- 模型选择器里每个模型右侧都有一个星标按钮，点一下即可收藏 / 取消收藏。
- 已收藏的模型固定在选择器最上方的「常用模型」分组里，不随供应商分组沉底。
- 悬停已收藏的模型会显示它所属的套餐名：`DeepSeek 账号`、`MiniMax Plan`、`OpenCode Go`、`千问 Token Plan`；未收藏的模型只显示模型名。
- 点击模型本体仍然按官方方式切换模型，搜索、推理等级、加载失败提示等原有行为保持不变。
- 禁用插件后立即恢复官方模型选择器，收藏数据仍保留在浏览器里，重新启用后继续可用。

## 与官方模型选择器的关系

本插件通过公开 Slot `conversation.input.model` 接管输入框的模型选择器，并依赖官方客户端组件 `dsh-client-ui-model-selection`（见 `package.json` 的 `dsh.client.inject`）。两者是「取代」关系，不是并存：启用本插件后模型菜单由本插件渲染，禁用后官方模型选择器立即恢复。

本插件只使用公开的客户端服务（`modelDirectories`、`sessions`、`locale`），不依赖任何 Harness Client 内部组件模块。若未来的 DSH 版本调整该 Slot 的 owner props 或服务契约，可能需要相应更新。

## 已知限制

启用期间，本插件的模型菜单**不渲染其他插件对 `conversation.input.model.label` / `conversation.input.model.options` 两个子 Slot 的贡献**（例如 agent-team 的团队模式开关行）。

原因：Slot registry 规定一个子 Slot key 只能被一个 entry 声明，声明权归官方模型选择器；本插件不能再声明同一 key（1.2.0 曾因此在启动时报 `already declared`）。这是有意取舍，不是缺陷；禁用本插件后，官方模型菜单立即恢复并重新渲染其他插件的贡献。

## 数据与隐私

- 收藏列表只写入当前浏览器的 `localStorage`，键名 `dsh-star-models/v1`。
- 不上传服务器、不写会话日志、不修改模型配置、不新增任何网络请求。
- 若浏览器禁用本地存储，收藏在当前页面会话内仍有效，但刷新后会丢失。
- 清除站点数据会一并清掉收藏列表。

## 参考与致谢

模型选择器的交互设计（模型旁的星标收藏 + 置顶「常用模型」分组）参考了 [OpenChamber](https://github.com/openchamber/openchamber) 的模型选择器（MIT 许可）。本插件代码为独立实现；本仓库与插件市场条目里的主页链接均指向本项目自己。

## 安装

在 DSH 的插件市场（Plugin Market）中把本仓库的市场索引添加为自定义源：

```
https://raw.githubusercontent.com/zjh19921008/dsh-star-models/main/market/index.json
```

raw 不可达时改用镜像地址：

```
https://cdn.jsdelivr.net/gh/zjh19921008/dsh-star-models@main/market/index.json
```

安装后刷新页面，打开输入框的模型选择器即可看到星标。也可以把本目录作为本地插件安装（Plugins → Add plugin）。

仓库主页与完整说明：https://github.com/zjh19921008/dsh-star-models#readme
