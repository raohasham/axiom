<script lang="ts">
	import { Meter, Stack } from '#lib';
	const value = 62;
</script>

<Stack>
	Storage · {value} GB of 100 GB<Meter.Root {value} aria-label="Storage used">
		<div data-meter-indicator style:width={value + '%'}></div>
	</Meter.Root>
</Stack>
