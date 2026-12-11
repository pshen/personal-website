# personal-website

Chenjun 的个人博客：摄影、代码和新技术。基于 [Astro](https://astro.build)，文章用 Markdown 写，推送到 GitHub 后自动部署到 GitHub Pages。

网址：https://pshen.github.io/personal-website/

## 第一次使用

1. 安装 [Node.js](https://nodejs.org) 22 或更新版本。
2. 在项目目录运行：

   ```bash
   npm install
   npm run dev        # 本地预览：http://localhost:4321/personal-website/
   ```

3. 在 GitHub 仓库页面打开 **Settings → Pages**，把 **Source** 设为 **GitHub Actions**（只需设置一次）。
4. `git push` 之后，Actions 页面会显示构建进度，完成后网站就上线了。

## 写文章

```bash
npm run new "文章标题" english-folder-name
```

会生成 `src/content/blog/english-folder-name/index.md`。图片直接放进同一个文件夹，在文章里这样写：

```md
![图片说明](./photo.jpg)
*这一行斜体会显示成图注*
```

文章头部字段：

| 字段 | 说明 |
| --- | --- |
| `title` | 标题（必填） |
| `date` | 日期（必填），如 `2026-12-11` |
| `description` | 一句话简介 |
| `cover` | 封面图，如 `./cover.jpg` |
| `tags` | 标签，如 `[摄影, 旅行]` |
| `draft` | `true` 时只在本地预览显示，不会发布 |

代码块用三个反引号加语言名，自动高亮：

````md
```python
print("hello")
```
````

## 相册

把照片放进 `src/photos/<相册名>/`，例如：

```
src/photos/2026-12 加那利群岛/01-泰德峰.jpg
src/photos/2026-12 加那利群岛/02-海边.jpg
```

- 相册按文件夹名倒序排列，所以建议用日期开头。
- 照片按文件名排序，文件名（去掉开头编号）就是照片标题。
- 相机、镜头、焦距、光圈、快门、ISO 会从 EXIF 自动读取，点开大图时显示。

**照片大小**：GitHub 单个文件上限 100 MB，仓库建议不超过 1 GB。上传前把照片导出成长边 2400–3000 px、质量 85% 左右的 JPEG（一般 1–3 MB），网站会再自动压缩成 WebP。导出时保留 EXIF 就能显示拍摄参数。

## 示例内容

`src/content/blog/` 里的 `photo-post-example`、`code-post-example`，以及 `src/photos/` 里的两个“示例相册”都是演示用的画图，可以直接删掉。`hello-world` 是速查文章，留着或删掉都行。

## 常改的地方

- 站名、简介、作者：`src/consts.ts`
- 首页文字：`src/pages/index.astro`
- 关于页：`src/pages/about.astro`
- 颜色、字体：`src/styles/global.css` 顶部的变量
- 网址：`astro.config.mjs` 里的 `SITE` 和 `BASE`。如果把仓库改名为 `pshen.github.io`，或绑定自己的域名，把 `BASE` 改成 `'/'`。

## 目录结构

```
src/
  content/blog/     文章（每篇一个文件夹）
  photos/           相册（每个相册一个文件夹）
  pages/            页面路由
  components/       组件（文章列表、照片网格、灯箱）
  layouts/          页面框架
  styles/           全局样式
.github/workflows/  自动部署
```
