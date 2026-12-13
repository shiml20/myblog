import { getCollection, type CollectionEntry } from 'astro:content';

// A translation shares its URL slug with the original. If only one language
// is published, link to that text in both editions and identify its language.
export async function postsFor(zh: boolean, preview = false) {
	const posts = await getCollection('blog', ({ data }) => preview || !data.draft);
	const selected = new Map<string, CollectionEntry<'blog'>>();
	for (const post of posts) {
		const english = post.id.startsWith('en/');
		const slug = post.id.replace(/^en\//, '');
		if (!selected.has(slug) || english === !zh) selected.set(slug, post);
	}
	return Array.from(selected, ([slug, post]) => ({
		slug, post, lang: post.id.startsWith('en/') ? 'en' : 'zh-CN',
	})).sort((a, b) => b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime());
}

export function readingMinutes(body = '') {
	const text = body.replace(/https?:\/\/\S+/g, '');
	const characters = text.match(/\p{Script=Han}/gu)?.length ?? 0;
	const words = text.match(/[a-z0-9]+/gi)?.length ?? 0;
	return Math.max(1, Math.ceil(characters / 350 + words / 220));
}
