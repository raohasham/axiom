<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		direction = 'column',
		gap = '0.75rem',
		align,
		justify,
		wrap = false,
		children,
		...rest
	}: ElementProps<
		'div',
		{ direction?: 'column' | 'row'; gap?: string; align?: string; justify?: string; wrap?: boolean }
	> = $props();
</script>

<div
	{...rest}
	bind:this={ref}
	data-ax="stack"
	style:display="flex"
	style:flex-direction={direction}
	style:gap
	style:align-items={align}
	style:justify-content={justify}
	style:flex-wrap={wrap ? 'wrap' : undefined}
>
	{@render children?.()}
</div>
