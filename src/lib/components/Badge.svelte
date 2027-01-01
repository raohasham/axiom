<script lang="ts">
	import type { ElementProps, Tone } from '../types.js';
	let {
		ref = $bindable(null),
		tone = 'neutral',
		dot = false,
		children,
		...rest
	}: ElementProps<'span', { tone?: Tone; dot?: boolean }> = $props();
</script>

<span {...rest} bind:this={ref} data-ax="badge" data-tone={tone}>
	{#if dot}<span data-ax="dot"></span>{/if}{@render children?.()}
</span>
