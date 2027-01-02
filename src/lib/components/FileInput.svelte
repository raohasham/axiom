<script lang="ts">
	import type { LeafProps } from '../types.js';
	let {
		ref = $bindable(),
		files = $bindable(),
		...rest
	}: LeafProps<'input', { type?: never; value?: never; files?: FileList }> = $props();
</script>

<input {...rest} type="file" bind:this={ref} bind:files data-ax="file" />
