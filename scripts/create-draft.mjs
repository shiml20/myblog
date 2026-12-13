import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const [slug, title, kind = 'essay', lang = 'zh', ...rest] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || !title?.trim() ||
	!['essay', 'note'].includes(kind) || !['zh', 'en'].includes(lang) || rest.length) {
	console.error('用法：npm run draft -- article-slug "文章标题" [essay|note] [zh|en]');
	process.exit(1);
}

const path = `src/content/blog/${lang === 'en' ? 'en/' : ''}${slug}.md`;
if (existsSync(path) || existsSync(`${path}x`)) {
	console.error(`文章地址 ${slug} 已被使用，请换一个 slug。`);
	process.exit(1);
}

const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
const template = lang === 'en'
	? `---\ntitle: ''\ndescription: ''\npubDate: ''\ntags: ${kind === 'note' ? '[Notes]' : '[]'}\ndraft: true\n---\n\n`
	: readFileSync(`src/content/templates/${kind}-template.md`, 'utf8');
const draft = template
	.replace(/^title:.*$/m, () => `title: ${JSON.stringify(title.trim())}`)
	.replace(/^pubDate:.*$/m, `pubDate: '${date}'`);

writeFileSync(path, draft, { flag: 'wx' });
console.log(`已创建 ${path}。运行 npm run dev 后，打开 ${lang === 'zh' ? '/zh' : ''}/blog/${slug}/ 预览草稿。`);
