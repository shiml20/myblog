export const kinds = ['essay', 'experiment', 'note'] as const;
export type Kind = typeof kinds[number];

export function kindLabels(zh: boolean) {
	return zh
		? { essay: '随笔', experiment: '实验', note: '笔记' }
		: { essay: 'Essays', experiment: 'Experiments', note: 'Notes' };
}
