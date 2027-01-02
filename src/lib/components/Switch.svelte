<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		checked = $bindable(),
		...rest
	}: LeafProps<'input', { type?: never; checked?: boolean }> = $props();
</script>

<input {...rest} type="checkbox" role="switch" bind:this={ref} bind:checked data-ax="switch" />
