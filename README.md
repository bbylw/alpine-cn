# Alpine.js 中文交互探索站 (Alpine.js Chinese Hub)

> 🚀 **在线站点**：[https://alpine.ndjp.net](https://alpine.ndjp.net)  
> 📦 **GitHub 仓库**：[https://github.com/bbylw/alpine-cn](https://github.com/bbylw/alpine-cn)  
> 🛠️ **技术栈**：React 19 + Alpine.js 3.17.1 + TypeScript 7 + Tailwind CSS v4 + Vite 8.2 + Bun 1.4

把交互写回 HTML，15 KB 就够了。涵盖 15 条核心指令、6 组魔法属性、8 大官方生态插件、微前端即时沙盒实验室与架构选型对比。

---

# Alpine.js 官方贡献与仓库指南

大部分问题请查阅 Alpine 官方文档：[Alpine 文档](https://alpinejs.dev)

欢迎通过向本仓库提交 PR 来更新文档。文档位于 [`/packages/docs`](https://github.com/alpinejs/alpine/tree/main/packages/docs) 目录中。

与贡献相关的内容请继续往下看。

> 在找 V2 文档？[点这里](https://github.com/alpinejs/alpine/tree/v2.8.2)

<p align="center"><a href="https://alpinejs.dev/patterns"><img src="https://github.com/alpinejs/alpine/raw/main/hero.jpg" alt="Alpine 组件模式"></a></p>

## 贡献指南：

### 快速开始

* 在本地克隆本仓库
* 运行 `npm install` 与 `npm run build`
* 在网页的 `<script>` 标签中引入 `/packages/alpinejs/dist/cdn.js` 文件即可开始使用！

### 概览

克隆本仓库到本地后，在仓库根目录运行 `npm install` 即可完成所有依赖的安装。

本仓库是一个使用 npm workspaces 管理的「单体仓库（mono-repo）」。每个包在 `/packages` 目录下都有自己的文件夹。

无需为每个包单独构建，所有包的打包都通过同一条命令完成：`npm run build`

下面是本仓库中各个包的简要介绍：

包 | 说明
--- | ---
[alpinejs](https://github.com/alpinejs/alpine/tree/main/packages/alpinejs) | Alpine 主仓库，包含 Alpine 的全部核心功能
[collapse](https://github.com/alpinejs/alpine/tree/main/packages/collapse) | 用于通过平滑动画展开和收起元素的插件
[csp](https://github.com/alpinejs/alpine/tree/main/packages/csp) | 提供「CSP 安全」版 Alpine 构建的仓库
[docs](https://github.com/alpinejs/alpine/tree/main/packages/docs) | Alpine 文档
[focus](https://github.com/alpinejs/alpine/tree/main/packages/focus) | 用于管理元素内焦点状态的插件
[history](https://github.com/alpinejs/alpine/tree/main/packages/history) | 用于将绑定数据通过 history API 同步到查询字符串参数的插件（名称可能会变更）
[intersect](https://github.com/alpinejs/alpine/tree/main/packages/intersect) | 用于根据元素与视口交叉情况触发 JS 表达式的插件
[mask](https://github.com/alpinejs/alpine/tree/main/packages/mask) | 用于在用户输入时自动格式化文本输入框的插件
[morph](https://github.com/alpinejs/alpine/tree/main/packages/morph) | 用于在页面内智能化变形 HTML（类似 morphdom）的插件
[persist](https://github.com/alpinejs/alpine/tree/main/packages/persist) | 用于跨页面加载持久化 Alpine 状态的插件

运行 `npm run [build/watch]` 后生成的编译 JS 文件（例如可被 `<script>` 标签引入的文件）存放在每个包的 `packages/[package]/dist` 目录中。

每个包至少应包含：一个「cdn」构建（自初始化，可通过 `<script defer>` 标签的 `src` 属性引入），以及一个 `module.[esm/cjs].js` 文件（用于作为 JS 模块导入，cjs 用于 node，esm 用于其他所有环境）。

Alpine V3 的打包完全由 ESBuild 处理。所有这些构建的配置都存放在 `scripts/build.js` 文件中。

### 测试

本仓库使用了两种不同的测试工具：Cypress（用于集成测试）和 Vitest（用于单元测试）。

所有测试都存放在 `/tests` 文件夹下，分为 `/tests/cypress` 和 `/tests/vitest` 两部分。

如果你只想运行 Cypress 并打开它的用户界面（开发期间推荐），可以运行：`npm run cypress`

如果你只想运行 Vitest 测试，可以像平常一样运行 `npm run vitest`，并针对特定测试进行筛选。
