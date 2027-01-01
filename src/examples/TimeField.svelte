<script lang="ts">
	import { TimeField, Stack } from '#lib';
</script>

<TimeField.Root locale="en-US">
	<Stack>
		<TimeField.Label>Start time</TimeField.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			<TimeField.Input name="value">
				{#snippet children({
					segments
				})}{#each segments as { part, value }, i (part + i)}<TimeField.Segment {part}>
							{value}
						</TimeField.Segment>{/each}{/snippet}
			</TimeField.Input>
		</Stack>
	</Stack>
</TimeField.Root>
