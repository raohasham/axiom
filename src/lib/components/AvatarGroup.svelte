<script lang="ts">
	import type { ElementProps, Size } from '../types.js';
	import Avatar from './Avatar.svelte';
	type Person = { id: string; name: string; src?: string; fallback?: string };
	let {
		ref = $bindable(null),
		people,
		limit = 4,
		size = 'md',
		label,
		...rest
	}: ElementProps<
		'div',
		{ people: readonly Person[]; limit?: number; size?: Size; label: string }
	> = $props();
	let visible = $derived(people.slice(0, Math.max(0, limit)));
</script>

<div {...rest} bind:this={ref} role="group" aria-label={label} data-ax="avatar-group">
	{#each visible as { id, name, src, fallback } (id)}<Avatar
			{name}
			{src}
			{fallback}
			{size}
		/>{/each}
	{#if visible.length < people.length}<Avatar
			{size}
			name={people
				.slice(visible.length)
				.map((p) => p.name)
				.join(', ')}
			fallback={'+' + (people.length - visible.length)}
		/>{/if}
</div>
