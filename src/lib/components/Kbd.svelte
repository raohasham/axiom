<script lang="ts">
	import type { ElementProps } from '../types.js';
	let { ref = $bindable(), children, ...rest }: ElementProps<'kbd'> = $props();
</script>

<kbd {...rest} bind:this={ref} data-ax="kbd">{@render children?.()}</kbd>
