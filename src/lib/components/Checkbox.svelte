<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		checked = $bindable(),
		indeterminate = $bindable(false),
		...rest
	}: ElementProps<'input', { type?: never; checked?: boolean; indeterminate?: boolean }> = $props();
</script>

<input
	{...rest}
	type="checkbox"
	bind:this={ref}
	bind:checked
	bind:indeterminate
	data-ax="checkbox"
/>
