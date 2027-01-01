<script lang="ts">
	import { TimeRangeField, Stack } from '#lib';
</script>

<TimeRangeField.Root locale="en-US">
	<Stack>
		<TimeRangeField.Label>Office hours</TimeRangeField.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			{#each ['start', 'end'] as const as type (type)}<TimeRangeField.Input {type} name={type}>
					{#snippet children({
						segments
					})}{#each segments as { part, value }, i (part + i)}<TimeRangeField.Segment {part}>
								{value}
							</TimeRangeField.Segment>{/each}{/snippet}
				</TimeRangeField.Input>{#if type === 'start'}–{/if}{/each}
		</Stack>
	</Stack>
</TimeRangeField.Root>
