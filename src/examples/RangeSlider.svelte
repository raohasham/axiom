<script lang="ts">
	import { RangeSlider, Stack } from '#lib';
	let value = $state<[number, number]>([20, 70]);
</script>

<Stack>
	<output>{value[0]} – {value[1]} km</output><RangeSlider
		bind:value
		labels={['Minimum distance', 'Maximum distance']}
	/>
</Stack>
