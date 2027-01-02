import {
	endOfMonth,
	endOfYear,
	startOfMonth,
	startOfYear,
	type DateValue
} from '@internationalized/date';

export function limitPlaceholder(next: DateValue, min?: DateValue, max?: DateValue) {
	if (min && next.compare(min) < 0) return min;
	if (max && next.compare(max) > 0) return max;
	return next;
}

// Match the day grid and Previous/Next controls. With timed bounds the
// first and last days of a period are checked at the cursor's time of day.
// The calendar implementation supplies leap months and calendar-specific years.
export function navigationOptions(
	date: DateValue,
	min?: DateValue,
	max?: DateValue,
	months?: readonly number[],
	years?: readonly number[]
) {
	const candidates =
		months ?? Array.from({ length: date.calendar.getMonthsInYear(date) }, (_, i) => i + 1);
	return {
		months: candidates.filter((month) => {
			const candidate = date.set({ month });
			return (
				candidate.month === month &&
				(!min || endOfMonth(candidate).compare(min) >= 0) &&
				(!max || startOfMonth(candidate).compare(max) <= 0)
			);
		}),
		// With no custom years, let Bits UI derive the default range.
		years: years?.length
			? years.filter((year) => {
					const candidate = date.set({ year });
					return (
						candidate.year === year &&
						(!min || endOfYear(candidate).compare(min) >= 0) &&
						(!max || startOfYear(candidate).compare(max) <= 0)
					);
				})
			: undefined
	};
}
