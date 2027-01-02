<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		label,
		value,
		max = 100,
		...rest
	}: LeafProps<'progress', { label: string; value?: number; max?: number }> = $props();
</script>

<progress {...rest} bind:this={ref} aria-label={label} data-ax="progress" {value} {max}></progress>
