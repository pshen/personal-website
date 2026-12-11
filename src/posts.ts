import { getCollection } from 'astro:content';

/** 所有已发布的文章（草稿只在本地 npm run dev 时显示），按日期倒序 */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
