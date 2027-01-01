<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		value = $bindable(),
		children,
		...rest
	}: ElementProps<'select', { value?: string; multiple?: false }> = $props();
</script>

<select {...rest} bind:this={ref} bind:value data-ax="native-select">{@render children?.()}</select>
