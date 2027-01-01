<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		orientation = 'horizontal',
		decorative = false,
		...rest
	}: ElementProps<
		'div',
		{ orientation?: 'vertical' | 'horizontal'; decorative?: boolean }
	> = $props();
</script>

<div
	{...rest}
	bind:this={ref}
	role={decorative ? 'presentation' : 'separator'}
	aria-orientation={decorative ? undefined : orientation}
	data-ax="separator"
	data-orientation={orientation}
></div>
