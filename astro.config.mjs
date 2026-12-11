// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// ─── 部署地址 ────────────────────────────────────────────────
// 仓库叫 personal-website 时，GitHub Pages 地址是 https://pshen.github.io/personal-website/
// 如果把仓库改名为 pshen.github.io，或绑定了自己的域名：把 BASE 改成 '/'，SITE 改成对应域名。
const SITE = 'https://pshen.github.io';
const BASE = '/personal-website';

export default defineConfig({
	site: SITE,
	base: BASE,
	trailingSlash: 'always',
	integrations: [sitemap()],
	image: {
		// 文章里的图片自动生成多种尺寸（srcset），手机只下载小图
		layout: 'constrained',
		responsiveStyles: true,
	},
	markdown: {
		shikiConfig: {
			// 代码高亮：跟随系统浅色 / 深色
			themes: { light: 'github-light', dark: 'github-dark' },
			wrap: false,
		},
	},
});
