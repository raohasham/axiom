<script lang="ts">
	import { DateRangeField, Stack } from '#lib';
</script>

<DateRangeField.Root locale="en-US">
	<Stack>
		<DateRangeField.Label>Travel dates</DateRangeField.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			{#each ['start', 'end'] as const as type (type)}<DateRangeField.Input {type} name={type}>
					{#snippet children({
						segments
					})}{#each segments as { part, value }, i (part + i)}<DateRangeField.Segment {part}>
								{value}
							</DateRangeField.Segment>{/each}{/snippet}
				</DateRangeField.Input>{#if type === 'start'}–{/if}{/each}
		</Stack>
	</Stack>
</DateRangeField.Root>
