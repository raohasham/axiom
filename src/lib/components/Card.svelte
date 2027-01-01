<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		variant = 'outline',
		padding,
		header,
		footer,
		children,
		...rest
	}: ElementProps<
		'div',
		{
			variant?: 'outline' | 'elevated' | 'soft';
			padding?: string;
			header?: Snippet;
			footer?: Snippet;
		}
	> = $props();
</script>

<div {...rest} bind:this={ref} data-ax="card" data-variant={variant} style:padding>
	{#if header}<div data-part="header">{@render header()}</div>{/if}
	{@render children?.()}
	{#if footer}<div data-part="footer">{@render footer()}</div>{/if}
</div>
