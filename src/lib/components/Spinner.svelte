<script lang="ts">
	import type { ElementProps, Size } from '../types.js';
	let {
		ref = $bindable(null),
		size = 'md',
		label = 'Loading',
		...rest
	}: ElementProps<'span', { size?: Size; label?: string }> = $props();
</script>

<span {...rest} bind:this={ref} role="status" aria-label={label} data-ax="spinner" data-size={size}
></span>
