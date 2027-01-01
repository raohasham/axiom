<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		min = '14rem',
		gap = '1rem',
		children,
		...rest
	}: ElementProps<'div', { min?: string; gap?: string }> = $props();
</script>

<div
	{...rest}
	bind:this={ref}
	data-ax="grid"
	style:display="grid"
	style:grid-template-columns={'repeat(auto-fit,minmax(min(100%,' + min + '),1fr))'}
	style:gap
>
	{@render children?.()}
</div>
