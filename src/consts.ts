// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Minglei Shi';
export const SITE_MAIN_URL = 'https://shiml20.github.io/';

/** 更换 `public/favicon.svg` 时递增，避免浏览器长期缓存旧图标 */
export const FAVICON_VERSION = '4';

const baseUrl = import.meta.env.BASE_URL ?? '/';

export function toInternalPath(path = '/'): string {
	const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
	const cleanPath = path.replace(/^\/+/, '');
	return cleanPath ? `${cleanBase}${cleanPath}` : cleanBase;
}

export function siteFor(url: URL) {
	const path = url.pathname.slice(toInternalPath().length).replace(/\/+$/, '');
	const zh = path === 'zh' || path.startsWith('zh/');
	const route = path.replace(/^zh(?:\/|$)/, '');
	const href = (part = '') => toInternalPath((zh ? 'zh/' : '') + part.replace(/^\/+/, ''));
	const alternate = toInternalPath((zh ? '' : 'zh/') + (route ? route + '/' : ''));
	return {
		zh, href, alternate, route,
		lang: zh ? 'zh-CN' : 'en',
		description: zh ? '史明磊关于人工智能、思考与协作的随笔、实验和笔记。'
			: 'Essays, experiments and notes by Minglei Shi on AI, attention, and how we work together.',
	};
}