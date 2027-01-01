<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		label,
		value,
		max = 100,
		...rest
	}: ElementProps<'progress', { label: string; value?: number; max?: number }> = $props();
</script>

<progress {...rest} bind:this={ref} aria-label={label} data-ax="progress" {value} {max}></progress>
