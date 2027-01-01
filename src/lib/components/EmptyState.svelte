<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		heading,
		description,
		icon,
		children,
		...rest
	}: ElementProps<'div', { heading: string; description?: string; icon?: Snippet }> = $props();
</script>

<div {...rest} bind:this={ref} data-ax="empty">
	{@render icon?.()}<strong>{heading}</strong>
	{#if description}<span>{description}</span>{/if}
	{@render children?.()}
</div>
