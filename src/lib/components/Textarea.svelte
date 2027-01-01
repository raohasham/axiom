<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		value = $bindable(),
		rows = 4,
		autosize = false,
		...rest
	}: ElementProps<'textarea', { value?: string; autosize?: boolean }> = $props();
</script>

<textarea
	{...rest}
	{rows}
	bind:this={ref}
	bind:value
	data-ax="textarea"
	data-auto={autosize || undefined}></textarea>
