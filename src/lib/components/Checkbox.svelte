<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		checked = $bindable(),
		indeterminate = $bindable(false),
		...rest
	}: LeafProps<'input', { type?: never; checked?: boolean; indeterminate?: boolean }> = $props();
</script>

<input
	{...rest}
	type="checkbox"
	bind:this={ref}
	bind:checked
	bind:indeterminate
	data-ax="checkbox"
/>
