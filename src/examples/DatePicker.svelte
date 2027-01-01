<script lang="ts">
	import { DatePicker, Stack } from '#lib';
	import { CalendarDate } from '@internationalized/date';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
</script>

<DatePicker.Root locale="en-US" weekdayFormat="short" placeholder={new CalendarDate(2026, 6, 12)}>
	<Stack>
		<DatePicker.Label>Due date</DatePicker.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			<DatePicker.Input name="value">
				{#snippet children({
					segments
				})}{#each segments as { part, value }, i (part + i)}<DatePicker.Segment {part}>
							{value}
						</DatePicker.Segment>{/each}{/snippet}
			</DatePicker.Input><DatePicker.Trigger aria-label="Open calendar" data-ax="button">
				<CalendarDays size={16} />
			</DatePicker.Trigger>
		</Stack>
	</Stack><DatePicker.Portal>
		<DatePicker.Content aria-label="Choose due date" sideOffset={6}>
			<DatePicker.Calendar>
				{#snippet children({ months, weekdays })}
					<DatePicker.Header role="presentation">
						<DatePicker.PrevButton>‹</DatePicker.PrevButton><DatePicker.Heading
						/><DatePicker.NextButton>›</DatePicker.NextButton>
					</DatePicker.Header>
					{#each months as month (month.value.toString())}
						<DatePicker.Grid>
							<DatePicker.GridHead>
								<DatePicker.GridRow>
									{#each weekdays as day, i (i)}<DatePicker.HeadCell>
											{day}
										</DatePicker.HeadCell>{/each}
								</DatePicker.GridRow>
							</DatePicker.GridHead>
							<DatePicker.GridBody>
								{#each month.weeks as week (week[0].toString())}<DatePicker.GridRow>
										{#each week as date (date.toString())}
											<DatePicker.Cell {date} month={month.value}>
												<DatePicker.Day>{date.day}</DatePicker.Day>
											</DatePicker.Cell>
										{/each}
									</DatePicker.GridRow>{/each}
							</DatePicker.GridBody>
						</DatePicker.Grid>
					{/each}{/snippet}
			</DatePicker.Calendar>
		</DatePicker.Content>
	</DatePicker.Portal>
</DatePicker.Root>
