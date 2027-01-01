<script lang="ts">
	import { DateField, Stack } from '#lib';
</script>

<DateField.Root locale="en-US">
	<Stack>
		<DateField.Label>Birthday</DateField.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			<DateField.Input name="value">
				{#snippet children({
					segments
				})}{#each segments as { part, value }, i (part + i)}<DateField.Segment {part}>
							{value}
						</DateField.Segment>{/each}{/snippet}
			</DateField.Input>
		</Stack>
	</Stack>
</DateField.Root>
