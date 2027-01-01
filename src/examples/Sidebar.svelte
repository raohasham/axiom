<script lang="ts">
	import { Sidebar } from '#lib';
	import House from '@lucide/svelte/icons/house';
	import Blocks from '@lucide/svelte/icons/blocks';
	import Book from '@lucide/svelte/icons/book-open';
	const items = [
		{ label: 'Home', href: '/', icon: House },
		{ label: 'Components', href: '/components', icon: Blocks },
		{ label: 'Guides', href: '/guides', icon: Book }
	];
	let collapsed = $state(false);
</script>

<Sidebar label="Workspace" {items} current="/components" bind:collapsed>
	{#snippet header(compact)}{#if !compact}<strong>Workspace</strong>{/if}{/snippet}
	{#snippet icon(item)}<item.icon size={17} />{/snippet}
</Sidebar>
