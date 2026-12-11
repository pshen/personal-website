import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { ImageMetadata } from 'astro';
import exifr from 'exifr';

/**
 * 相册：把照片放进 src/photos/<相册名>/ 文件夹即可。
 * 文件夹名建议以日期开头，例如 "2026-12 加那利群岛"，相册按名字倒序排列（新的在前）。
 * 照片按文件名排序；拍摄参数（相机、镜头、光圈、快门、ISO）会自动从 EXIF 读取。
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
	'/src/photos/**/*.{jpg,jpeg,JPG,JPEG,png,PNG,webp,avif}',
	{ eager: true },
);

export interface Photo {
	image: ImageMetadata;
	name: string;
	album: string;
	exif?: string;
	taken?: Date;
}

export interface Album {
	name: string;
	title: string;
	slug: string;
	photos: Photo[];
}

function fmtExposure(t?: number) {
	if (!t) return undefined;
	return t >= 1 ? `${t}s` : `1/${Math.round(1 / t)}s`;
}

export async function readExif(key: string) {
	try {
		const buf = await readFile(path.isAbsolute(key) && !key.startsWith('/src/') ? key : path.join(process.cwd(), key));
		const e = await exifr.parse(buf, [
			'Make', 'Model', 'LensModel', 'FocalLength', 'FNumber', 'ExposureTime', 'ISO', 'DateTimeOriginal',
		]);
		if (!e) return {};
		const make = (e.Make ?? '').replace(/corporation|co\.,? ?ltd\.?/gi, '').trim();
		let model = e.Model ?? '';
		if (make && !model.toLowerCase().startsWith(make.toLowerCase().split(' ')[0])) model = `${make} ${model}`;
		const parts = [
			model,
			e.LensModel,
			e.FocalLength && `${Math.round(e.FocalLength)}mm`,
			e.FNumber && `f/${e.FNumber}`,
			fmtExposure(e.ExposureTime),
			e.ISO && `ISO ${e.ISO}`,
		].filter(Boolean);
		return { exif: parts.length ? parts.join(' · ') : undefined, taken: e.DateTimeOriginal as Date | undefined };
	} catch {
		return {};
	}
}

let cache: Album[] | undefined;

export async function getAlbums(): Promise<Album[]> {
	if (cache) return cache;
	const map = new Map<string, Photo[]>();
	for (const [key, mod] of Object.entries(files)) {
		const rel = key.replace('/src/photos/', '');
		const parts = rel.split('/');
		const album = parts.length > 1 ? parts[0] : '未分类';
		const name = parts.at(-1)!.replace(/\.[^.]+$/, '');
		const photo: Photo = { image: mod.default, name, album, ...(await readExif(key)) };
		if (!map.has(album)) map.set(album, []);
		map.get(album)!.push(photo);
	}
	cache = [...map.entries()]
		.sort(([a], [b]) => b.localeCompare(a, 'zh'))
		.map(([name, photos]) => ({
			name,
			title: name.replace(/^\d{4}[-_.]?\d{0,2}[-_. ]*/, '') || name,
			slug: encodeURIComponent(name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '')),
			photos: photos.sort((a, b) => a.name.localeCompare(b.name, 'zh', { numeric: true })),
		}));
	return cache;
}
