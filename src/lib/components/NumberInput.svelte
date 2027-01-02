<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		value = $bindable(),
		...rest
	}: ElementProps<'input', { type?: never; value?: number }> = $props();
</script>

<input
	{...rest}
	type="number"
	bind:this={ref}
	bind:value={() => value, (next) => (value = next ?? undefined)}
	data-ax="input"
/>
