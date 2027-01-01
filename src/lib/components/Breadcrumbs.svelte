<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	type Crumb = { href: string; label: string };
	let {
		ref = $bindable(null),
		items,
		label = 'Breadcrumb',
		link,
		...rest
	}: ElementProps<
		'nav',
		{ items: readonly Crumb[]; label?: string; link?: Snippet<[Crumb]> }
	> = $props();
</script>

<nav {...rest} bind:this={ref} aria-label={label} data-ax="breadcrumbs">
	<ol>
		{#each items as item, i (item.href)}
			<li>
				{#if i === items.length - 1}<span aria-current="page">
						{item.label}
					</span>{:else if link}{@render link(item)}{:else}<a href={item.href}>{item.label}</a>{/if}
			</li>
		{/each}
	</ol>
</nav>
