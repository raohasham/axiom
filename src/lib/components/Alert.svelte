<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps, Tone } from '../types.js';
	let {
		ref = $bindable(null),
		tone = 'info',
		heading,
		icon,
		children,
		...rest
	}: ElementProps<'div', { tone?: Tone; heading?: string; icon?: Snippet }> = $props();
</script>

<div role="status" {...rest} bind:this={ref} data-ax="alert" data-tone={tone}>
	{@render icon?.()}
	<div>
		{#if heading}<strong>{heading}</strong>{/if}{@render children?.()}
	</div>
</div>
