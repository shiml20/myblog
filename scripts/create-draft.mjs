import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const [slug, title, kind = 'essay', lang = 'zh', ...rest] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || !title?.trim() ||
	!['essay', 'experiment', 'note'].includes(kind) || !['zh', 'en'].includes(lang) || rest.length) {
	console.error('用法：npm run draft -- article-slug "文章标题" [essay|experiment|note] [zh|en]');
	process.exit(1);
}

const base = `src/content/blog/${lang === 'en' ? 'en/' : ''}${slug}`;
const experiment = kind === 'experiment';
const path = `${base}.${experiment ? 'mdx' : 'md'}`;
if (existsSync(`${base}.md`) || existsSync(`${base}.mdx`)) {
	console.error(`文章地址 ${slug} 已被使用，请换一个 slug。`);
	process.exit(1);
}

const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
const extension = experiment ? (lang === 'en' ? 'en.mdx' : 'mdx') : 'md';
const template = lang === 'en' && !experiment
	? `---\ntitle: ''\nkind: ${kind}\ndescription: ''\npubDate: ''\ntags: []\ndraft: true\n---\n\n`
	: readFileSync(`src/content/templates/${kind}-template.${extension}`, 'utf8');
const draft = template
	.replace(/^title:.*$/m, () => `title: ${JSON.stringify(title.trim())}`)
	.replace(/^pubDate:.*$/m, `pubDate: '${date}'`);

writeFileSync(path, draft, { flag: 'wx' });
console.log(`已创建 ${path}。运行 npm run dev 后，打开 ${lang === 'zh' ? '/zh' : ''}/blog/${slug}/ 预览草稿。`);
