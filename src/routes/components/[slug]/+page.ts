import type { Component } from 'svelte';
import type { PageLoad } from './$types';
const demos = import.meta.glob<{ default: Component }>('../../../examples/*.svelte');
export const load: PageLoad = async ({ data }) => {
	const { default: Example } = await demos['../../../examples/' + data.name + '.svelte']();
	return { ...data, Example };
};
