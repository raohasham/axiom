<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		width = '100%',
		height = '1em',
		circle = false,
		...rest
	}: ElementProps<'span', { width?: string; height?: string; circle?: boolean }> = $props();
</script>

<span
	{...rest}
	bind:this={ref}
	aria-hidden="true"
	data-ax="skeleton"
	style:width
	style:height
	style:border-radius={circle ? '50%' : undefined}
></span>
