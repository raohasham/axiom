<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		orientation = 'horizontal',
		decorative = false,
		...rest
	}: LeafProps<'div', { orientation?: 'vertical' | 'horizontal'; decorative?: boolean }> = $props();
</script>

<div
	{...rest}
	bind:this={ref}
	role={decorative ? 'presentation' : 'separator'}
	aria-orientation={decorative ? undefined : orientation}
	data-ax="separator"
	data-orientation={orientation}
></div>
