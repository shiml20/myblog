import { postsFor } from '../lib/posts';

// Small public index for the separate Vue homepage. Never include drafts.
export async function GET() {
	const entries = await postsFor(false);
	return Response.json(entries.slice(0, 3).map(({ slug, lang, post }) => ({
		slug, lang, title: post.data.title, date: post.data.pubDate.toISOString().slice(0, 10),
	})));
}
