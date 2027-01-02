<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		value = $bindable(),
		rows = 4,
		autosize = false,
		...rest
	}: LeafProps<'textarea', { value?: string; autosize?: boolean }> = $props();
</script>

<textarea
	{...rest}
	{rows}
	bind:this={ref}
	bind:value
	data-ax="textarea"
	data-auto={autosize || undefined}></textarea>
