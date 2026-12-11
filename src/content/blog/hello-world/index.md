---
title: 你好，世界：这个博客怎么用
description: 写给未来的自己 —— 新建文章、插图片、加标签的速查。
date: 2026-12-11
cover: ./cover.jpg
tags: [博客, 指南]
---

这是博客的第一篇文章。它同时也是一份速查表，以后忘了怎么写就回来看看。

## 新建一篇文章

在项目目录里运行：

```bash
npm run new "我的新文章"
```

会在 `src/content/blog/` 下生成一个文件夹，里面有一个 `index.md`。把图片直接拖进这个文件夹，然后在 Markdown 里用相对路径引用：

```md
![图片说明](./photo.jpg)
```

构建时图片会被自动压缩、转成 WebP，并生成多种尺寸，手机上只下载小图。

## 文章头部（frontmatter）

```yaml
---
title: 文章标题
description: 一句话简介，会显示在列表和搜索结果里
date: 2026-12-11
cover: ./cover.jpg   # 可选，封面图
tags: [摄影, 旅行]    # 可选
draft: true          # 可选，草稿只在本地预览时显示
---
```

## 发布

```bash
git add .
git commit -m "新文章"
git push
```

推送后 GitHub Actions 会自动构建，一两分钟后网站就更新了。

> 小提示：图片下面紧跟一行 *斜体文字*，会被显示成图注。
