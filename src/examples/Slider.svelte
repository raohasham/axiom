<script lang="ts">
	import { Slider } from '#lib';
	import Volume2 from '@lucide/svelte/icons/volume-2';
	let value = $state(65);
</script>

<div><Volume2 size={19} /><Slider label="Volume" bind:value /><output>{value}%</output></div>

<style>
	div {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		width: 100%;
		max-width: 16rem;
	}
	div :global(svg) {
		flex: none;
	}
	output {
		font-variant-numeric: tabular-nums;
		min-width: 2.5rem;
	}
</style>
