<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		checked = $bindable(),
		...rest
	}: ElementProps<'input', { type?: never; checked?: boolean }> = $props();
</script>

<input {...rest} type="checkbox" role="switch" bind:this={ref} bind:checked data-ax="switch" />
