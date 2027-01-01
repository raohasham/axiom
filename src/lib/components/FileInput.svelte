<script lang="ts">
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		files = $bindable(),
		...rest
	}: ElementProps<'input', { type?: never; value?: never; files?: FileList }> = $props();
</script>

<input {...rest} type="file" bind:this={ref} bind:files data-ax="file" />
