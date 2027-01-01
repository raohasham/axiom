<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		header,
		footer,
		children,
		...rest
	}: ElementProps<'div', { header?: Snippet; footer?: Snippet }> = $props();
</script>

<div {...rest} bind:this={ref} data-ax="card">
	{#if header}<div data-part="header">{@render header()}</div>{/if}
	{@render children?.()}
	{#if footer}<div data-part="footer">{@render footer()}</div>{/if}
</div>
