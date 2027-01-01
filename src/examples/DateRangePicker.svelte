<script lang="ts">
	import { DateRangePicker, Portal, Stack } from '#lib';
	import { CalendarDate } from '@internationalized/date';
	import CalendarDays from '@lucide/svelte/icons/calendar-days';
</script>

<DateRangePicker.Root
	locale="en-US"
	weekdayFormat="short"
	placeholder={new CalendarDate(2026, 6, 12)}
>
	<Stack>
		<DateRangePicker.Label>Stay dates</DateRangePicker.Label><Stack
			direction="row"
			align="center"
			gap=".5rem"
			wrap
		>
			{#each ['start', 'end'] as const as type (type)}<DateRangePicker.Input {type} name={type}>
					{#snippet children({
						segments
					})}{#each segments as { part, value }, i (part + i)}<DateRangePicker.Segment {part}>
								{value}
							</DateRangePicker.Segment>{/each}{/snippet}
				</DateRangePicker.Input>{#if type === 'start'}–{/if}{/each}<DateRangePicker.Trigger
				aria-label="Open calendar"
				data-ax="button"
			>
				<CalendarDays size={16} />
			</DateRangePicker.Trigger>
		</Stack>
	</Stack><Portal>
		<DateRangePicker.Content aria-label="Choose stay dates" sideOffset={6}>
			<DateRangePicker.Calendar>
				{#snippet children({ months, weekdays })}
					<DateRangePicker.Header role="presentation">
						<DateRangePicker.PrevButton>‹</DateRangePicker.PrevButton><DateRangePicker.Heading
						/><DateRangePicker.NextButton>›</DateRangePicker.NextButton>
					</DateRangePicker.Header>
					{#each months as month (month.value.toString())}
						<DateRangePicker.Grid>
							<DateRangePicker.GridHead>
								<DateRangePicker.GridRow>
									{#each weekdays as day, i (i)}<DateRangePicker.HeadCell>
											{day}
										</DateRangePicker.HeadCell>{/each}
								</DateRangePicker.GridRow>
							</DateRangePicker.GridHead>
							<DateRangePicker.GridBody>
								{#each month.weeks as week (week[0].toString())}<DateRangePicker.GridRow>
										{#each week as date (date.toString())}
											<DateRangePicker.Cell {date} month={month.value}>
												<DateRangePicker.Day>{date.day}</DateRangePicker.Day>
											</DateRangePicker.Cell>
										{/each}
									</DateRangePicker.GridRow>{/each}
							</DateRangePicker.GridBody>
						</DateRangePicker.Grid>
					{/each}{/snippet}
			</DateRangePicker.Calendar>
		</DateRangePicker.Content>
	</Portal>
</DateRangePicker.Root>
