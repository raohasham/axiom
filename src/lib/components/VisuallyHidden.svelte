<script lang="ts">
	import type { ElementProps } from '../types.js';
	let { ref = $bindable(null), children, ...rest }: ElementProps<'span'> = $props();
</script>

<span {...rest} bind:this={ref} data-ax="visually-hidden">{@render children?.()}</span>

<style>
	span:not(:focus-within) {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
