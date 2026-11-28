# 泡泡雨的个人主页

我是泡泡雨。这里可以读到我的计算机视觉笔记，查一条 Conda 命令，也可以看看我平时喜欢的娱乐活动。

[**🖥️ 在线访问个人主页**](https://babo-hxq.github.io/)

![泡泡雨的首页预览，深色导航栏下方是《明日方舟》横幅、头像和「关于我」介绍](docs/images/homepage-preview.png)

## 🧭 站点导航

| 页面 | 可以看到什么 |
| --- | --- |
| [首页](https://babo-hxq.github.io/) | 从「关于我」认识我，也可以从这里进入其他三个板块。 |
| [我的爱好](https://babo-hxq.github.io/hobbies/) | 棋类、《明日方舟》、建筑与经营类游戏、《红色警戒》四个兴趣分区。 |
| [我的资料库](https://babo-hxq.github.io/library/) | 课程笔记和开发工具笔记，支持按分类、标签浏览，也可以搜索文章标题和正文。 |
| [个人简历](https://babo-hxq.github.io/resume/) | 输入访问码后，浏览器会解密简历，展示我的教育、项目和校园经历。 |

## 🧩 项目结构

网站基于 Fuwari 主题。Astro 将 Markdown 笔记生成静态文章，Pagefind 在构建时生成全文搜索索引。Svelte 负责搜索框和简历解锁等交互。站点支持明暗模式和自选主题色。

- 页面路由放在 `src/pages/`，导航栏、侧栏和搜索框等共用组件放在 `src/components/`。
- 首页自我介绍和资料库笔记都用 Markdown 编写，文章配图可以和笔记放在同一目录。[首页原文](src/content/spec/home.md) · [笔记目录](src/content/posts/)
- 昵称、头像、横幅和顶部导航都在站点配置中设置。[站点配置](src/config.ts)
- 推送到 `main` 后，GitHub Actions 会构建网站并发布到 GitHub Pages。[部署工作流](.github/workflows/build.yml)

## 🚀 本地运行

在项目根目录使用 Node.js 22 和 pnpm 9.14.4 运行以下命令。

```sh
pnpm install
pnpm dev
```

要预览含完整搜索索引的发布版本，可运行 `pnpm run preview:3min`。预览启动 3 分钟后自动关闭。

克隆时的模板说明保存在 `docs/` 中。[Fuwari 原版 README](docs/Fuwari-README.md) · [模板中文说明](docs/README.zh-CN.md) · [Fuwari 上游仓库](https://github.com/saicaca/fuwari)
