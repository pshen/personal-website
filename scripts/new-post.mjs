// 用法：npm run new "文章标题" [文件夹名]
// 例子：npm run new "加那利群岛之旅" canary-islands
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const title = process.argv[2];
if (!title) {
	console.log('用法：npm run new "文章标题" [文件夹名(英文，可选)]');
	process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const slug =
	process.argv[3] ||
	title
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-|-$/g, '') ||
	today;
const dir = path.join('src/content/blog', slug);
if (existsSync(dir)) {
	console.error(`已存在：${dir}`);
	process.exit(1);
}
mkdirSync(dir, { recursive: true });
writeFileSync(
	path.join(dir, 'index.md'),
	`---
title: ${title}
description: ''
date: ${today}
tags: []
draft: true
---

在这里开始写。图片放进这个文件夹，然后这样引用：

![说明](./photo.jpg)
`,
);
console.log(`已创建 ${dir}/index.md （draft: true，写完记得改成 false 或删掉这一行）`);
