<script lang="ts">
	import { Calendar } from '#lib';
	import { CalendarDate, type DateValue } from '@internationalized/date';
	let value = $state.raw<DateValue | undefined>(new CalendarDate(2026, 6, 12));
</script>

<Calendar bind:value locale="en-US" calendarLabel="Trip date" />
