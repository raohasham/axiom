<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import ChevronDown from '@lucide/svelte/icons/chevron-down';
	import LayoutGrid from '@lucide/svelte/icons/layout-grid';
	import List from '@lucide/svelte/icons/list';
	import X from '@lucide/svelte/icons/x';
	import SearchX from '@lucide/svelte/icons/search-x';
	import { catalog, categories, matches } from '../../catalog.js';
	import Tile from '../../site/Tile.svelte';
	import Blueprint from '../../site/Blueprint.svelte';
	import { Button } from '#lib';
	let query = $state(''),
		category = $state(''),
		list = $state(false);
	let results = $derived(
		catalog.filter((entry) => (!category || entry.category === category) && matches(entry, query))
	);
</script>

<svelte:head>
	<title>Components · Axiom UI</title><meta
		name="description"
		content="Explore accessible, customizable components for Svelte 5. Browse examples, APIs and implementation guides."
	/>
</svelte:head>
<div class="intro">
	<Blueprint />
	<div class="intro-text">
		<h1>Components <span>{catalog.length}</span></h1>
		<p>Accessible, customizable building blocks for Svelte 5.</p>
	</div>
</div>
<div class="tools">
	<div class="filter">
		<Search size={17} /><input
			aria-label="Filter components"
			bind:value={query}
			placeholder="Search components…"
		/>{#if query}<button aria-label="Clear filter" onclick={() => (query = '')}>
				<X size={16} />
			</button>{/if}
	</div>
	<div class="category">
		<select aria-label="Category" bind:value={category}>
			<option value="">All categories</option>{#each categories as group (group)}<option>
					{group}
				</option>{/each}
		</select><ChevronDown size={15} />
	</div>
	<div class="switcher" role="group" aria-label="View">
		<button aria-pressed={!list} aria-label="Grid view" onclick={() => (list = false)}>
			<LayoutGrid size={16} />
		</button>
		<button aria-pressed={list} aria-label="List view" onclick={() => (list = true)}>
			<List size={17} />
		</button>
	</div>
</div>
<div class="sr-only" role="status">{results.length} results</div>
<div class={['tiles', { list }]}>
	{#each results as entry (entry.name)}
		<Tile {entry} {list} />
	{:else}
		<div class="nothing">
			<SearchX size={27} /><strong>No matching components</strong><Button
				variant="outline"
				onclick={() => {
					category = '';
					query = '';
				}}
			>
				Clear filters
			</Button>
		</div>
	{/each}
</div>
