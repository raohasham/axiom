<script lang="ts">
	import { Calendar, Stack, Checkbox } from '#lib';
	import { CalendarDate, type DateValue } from '@internationalized/date';
	let value = $state.raw<DateValue | undefined>(new CalendarDate(2026, 6, 12));
	let jump = $state(false);
</script>

<Stack align="center">
	<Calendar
		bind:value
		locale="en-US"
		calendarLabel="Trip date"
		navigation={jump ? 'select' : 'buttons'}
		minValue={new CalendarDate(2020, 1, 1)}
		maxValue={new CalendarDate(2030, 12, 31)}
		yearProps={{ years: Array.from({ length: 11 }, (_, i) => 2020 + i) }}
		isDateUnavailable={(date) => date.day === 13}
	/>
	<label><Checkbox bind:checked={jump} /> Choose month and year</label>
</Stack>
