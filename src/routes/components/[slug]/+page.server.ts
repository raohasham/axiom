import { error } from '@sveltejs/kit';
import { codeToHtml } from 'shiki';
import { catalog } from '../../../catalog.js';
import type { PageServerLoad } from './$types';

const examples = import.meta.glob<string>('../../../examples/*.svelte', {
	query: '?raw',
	import: 'default'
});
export const load: PageServerLoad = async ({ params }) => {
	const entry = catalog.find(({ slug }) => slug === params.slug);
	if (!entry) error(404, 'Component not found');
	const source = (await examples['../../../examples/' + entry.name + '.svelte']())
		.replaceAll("'#lib'", "'@raohasham/axiom-ui'")
		.replace(
			/['"]\/people\/([\w-]+)\.jpg['"]/g,
			"'https://images.unsplash.com/photo-$1?w=120&h=120&fit=crop&crop=faces'"
		);
	const highlighted = await codeToHtml(source, { lang: 'svelte', theme: 'github-dark-default' });
	return { name: entry.name, source, highlighted };
};
