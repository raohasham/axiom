<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		value = $bindable(),
		...rest
	}: LeafProps<'input', { type?: never; value?: number }> = $props();
</script>

<input
	{...rest}
	type="number"
	bind:this={ref}
	bind:value={() => value, (next) => (value = next ?? undefined)}
	data-ax="input"
/>
