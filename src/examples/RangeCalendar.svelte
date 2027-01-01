<script lang="ts">
	import { RangeCalendar } from '#lib';
	import { CalendarDate } from '@internationalized/date';
</script>

<RangeCalendar.Root
	locale="en-US"
	weekdayFormat="short"
	placeholder={new CalendarDate(2026, 6, 12)}
	calendarLabel="Vacation days"
>
	{#snippet children({ months, weekdays })}
		<RangeCalendar.Header>
			<RangeCalendar.PrevButton>‹</RangeCalendar.PrevButton><RangeCalendar.Heading
			/><RangeCalendar.NextButton>›</RangeCalendar.NextButton>
		</RangeCalendar.Header>
		{#each months as month (month.value.toString())}
			<RangeCalendar.Grid>
				<RangeCalendar.GridHead>
					<RangeCalendar.GridRow>
						{#each weekdays as day, i (i)}<RangeCalendar.HeadCell>
								{day}
							</RangeCalendar.HeadCell>{/each}
					</RangeCalendar.GridRow>
				</RangeCalendar.GridHead>
				<RangeCalendar.GridBody>
					{#each month.weeks as week (week[0].toString())}<RangeCalendar.GridRow>
							{#each week as date (date.toString())}
								<RangeCalendar.Cell {date} month={month.value}>
									<RangeCalendar.Day>{date.day}</RangeCalendar.Day>
								</RangeCalendar.Cell>
							{/each}
						</RangeCalendar.GridRow>{/each}
				</RangeCalendar.GridBody>
			</RangeCalendar.Grid>
		{/each}{/snippet}
</RangeCalendar.Root>
