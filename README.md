# Minglei Shi · Writing

基于 [Astro](https://astro.build/) 的静态双语博客：[默认英文](https://shiml20.github.io/myblog/) · [中文版](https://shiml20.github.io/myblog/zh/)。生产环境 `base` 为 `/myblog`，见 `astro.config.mjs`。

## 本地开发

需要 **Node.js ≥ 22.12**（见 `package.json` 的 `engines`）。

```sh
npm install
npm run dev
```

开发地址默认为 `http://localhost:4321`。

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发 |
| `npm run build` | 构建到 `dist/` |
| `npm run preview` | 本地预览生产构建 |

## 写一篇新文章

在仓库根目录运行以下命令。两种语言共用一个 slug，已有文章不会被覆盖：

```sh
npm run draft -- attention-budget "我如何给 AI 分配注意力"
npm run draft -- attention-budget "How I Budget My Attention" essay en
npm run draft -- reading-notes "本周阅读笔记" note
npm run draft -- agent-tools "工具是否改变了结果？" experiment
npm run draft -- agent-tools "Do Tools Change the Outcome?" experiment en
```

1. 中文稿在 `src/content/blog/`，英文稿在其 `en/` 子目录。只发布一种语言时，两版都显示可用原文并标明语言，不会自动翻译。
2. 运行 `npm run dev`，访问 `/blog/attention-budget/` 和 `/zh/blog/attention-budget/` 分别预览英文与中文。`draft: true` 不会进入生产页面或站点地图。
3. 两版分别填写 `description` 和 `tags`，使用相同的 `YYYY-MM-DD` 发布日期。封面可选，路径相对于文章文件。
4. 改为 `draft: false` 后运行 `npm run build` 检查。归档和主题自动更新。未来日期不会自动延迟发布。

### 选用写作结构

- `essay`（默认）和 `note` 使用 Markdown，`experiment` 使用 MDX。`kind` 决定栏目，`tags` 表示主题；同一篇译文使用相同的 `kind`。不带 `kind` 的旧稿归入随笔。
- 两个或更多 `##` 标题会生成吸顶目录。可在 frontmatter 加 `takeaway` 写一句话结论，以及 `updates: [{ date: '2026-12-14', note: '补充对照组' }]` 记录更新。
- 实验模板已引入 `Question` 与 `Comparison`。问题状态为 `open`、`partial` 或 `answered`；后两者必须填写 `answer`。将可复核的记录放在 `<div slot="record">`，不需要时去掉整个 div。对照图的每行包含 `label`、非负数 `value` 和点击后显示的 `detail`；条长按同图最大值归一。实验页自动生成 BibTeX。
- **草稿不生成公开页面，但提交到公开仓库的源文件仍可见。**
- `writing.json` 由构建自动生成，供个人主页读取最新三篇公开文章，英文优先，不包含正文或草稿。主页和博客独立发布时，先发布博客即可。

## 部署

仓库推送到 `main` 后由 GitHub Actions 发布。也可在仓库根目录使用脚本（会先 `build`、再提交并 push）：

```sh
./scripts/deploy.sh -m "chore: 更新首页"
```

常用选项：`--build-only` 只构建不提交；`--dry-run` 打印将执行的命令；`--no-push` 只提交不推送。详见脚本内注释。

## 目录结构（摘要）

```text
public/          # 静态资源（favicon 等）
src/
  components/    # Header、Footer、BaseHead 等
  content/blog/    # 文章 Markdown / MDX
  layouts/         # 文章页布局
  pages/           # 路由（含首页 index.astro）
  styles/          # 全局样式与设计 token
scripts/deploy.sh
DESIGN.md / PRODUCT.md   # 设计与产品说明（维护站点时可参考）
```

## 设计说明

视觉与排版约定写在 **`DESIGN.md`**；站点定位与内容方向写在 **`PRODUCT.md`**。

## 许可与致谢

初版由 Astro Blog 模板演进而来；主题气质与 Bear Blog 一脉相承。具体许可以仓库内 LICENSE 为准（若未添加可自行补充）。
