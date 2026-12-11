// 把文章里引用的外部图片（Flickr、旧 WordPress）下载到文章文件夹，并把链接改成本地路径。
// 用法：node scripts/localize-images.mjs
// 可以重复运行：已经下载过的图片会跳过，失败的下次再试。
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const BLOG = 'src/content/blog';
const HOSTS = /^(live\.staticflickr\.com|farm\d+\.static\.?flickr\.com|[\w-]+\.files\.wordpress\.com|paranonia\.wordpress\.com)$/;
const IMG = /!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g;

/** Flickr 先试 1024px 大图（_b），失败再用原来的尺寸；WordPress 去掉 ?w= 拿原图 */
function candidates(url) {
	const u = new URL(url);
	if (u.hostname.includes('flickr')) {
		u.hostname = 'live.staticflickr.com';
		u.protocol = 'https:';
		const m = u.pathname.match(/^(.*\/\d+_[0-9a-f]+)(_[a-z])?\.(jpg|png|gif)$/i);
		const orig = u.toString();
		if (m && !['_o', '_b', '_h', '_k'].includes(m[2] ?? '')) {
			u.pathname = `${m[1]}_b.${m[3]}`;
			return [u.toString(), orig];
		}
		return [orig];
	}
	u.search = '';
	u.protocol = 'https:';
	return [u.toString()];
}

async function download(urls) {
	for (const url of urls) {
		try {
			const res = await fetch(url, { redirect: 'follow' });
			const type = res.headers.get('content-type') ?? '';
			// Flickr 对不存在的尺寸会返回一张“图片不可用”的占位图（重定向到 photo_unavailable）
			if (!res.ok || !type.startsWith('image/') || res.url.includes('photo_unavailable')) continue;
			const buf = Buffer.from(await res.arrayBuffer());
			if (buf.length < 2000) continue;
			return { buf, url };
		} catch {
			/* 试下一个 */
		}
	}
	return null;
}

const failed = [];
let done = 0;

for (const dir of readdirSync(BLOG)) {
	const file = path.join(BLOG, dir, 'index.md');
	if (!existsSync(file)) continue;
	let md = readFileSync(file, 'utf8');
	const used = new Set(readdirSync(path.join(BLOG, dir)));
	const jobs = [...md.matchAll(IMG)].filter(([, , url]) => HOSTS.test(new URL(url).hostname));
	if (!jobs.length) continue;

	// 每篇文章并发下载
	const results = await Promise.all(
		jobs.map(async ([whole, alt, url]) => ({ whole, alt, url, got: await download(candidates(url)) })),
	);
	for (const { whole, alt, url, got } of results) {
		if (!got) {
			failed.push(`${dir}: ${url}`);
			continue;
		}
		let name = decodeURIComponent(path.basename(new URL(url).pathname)).replace(/[^\w.\-一-鿿]/g, '_');
		const ext = path.extname(name) || '.jpg';
		const stem = path.basename(name, ext);
		for (let i = 2; used.has(name); i++) name = `${stem}-${i}${ext}`;
		used.add(name);
		writeFileSync(path.join(BLOG, dir, name), got.buf);
		md = md.replace(whole, `![${alt}](./${name})`);
		done++;
	}
	writeFileSync(file, md);
	process.stdout.write(`✓ ${dir}\n`);
}

console.log(`\n下载完成：${done} 张`);
if (failed.length) {
	console.log(`\n以下 ${failed.length} 张下载失败（链接保持不变，可以再运行一次重试）：`);
	failed.forEach((f) => console.log('  ' + f));
}
