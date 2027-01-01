<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		label,
		children,
		...rest
	}: ElementProps<'div', { label: string }> = $props();
</script>

<div {...rest} bind:this={ref} role="group" aria-label={label} data-ax="button-group">
	{@render children?.()}
</div>
