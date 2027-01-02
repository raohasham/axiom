import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	CalendarDate,
	CalendarDateTime,
	HebrewCalendar,
	toCalendarDate
} from '@internationalized/date';
import { limitPlaceholder, navigationOptions } from '../src/lib/internal/calendar.ts';

test('partial years clamp navigation and retain the boundary months', () => {
	const start = new CalendarDate(2025, 10, 1);
	const end = new CalendarDate(2026, 8, 30);
	const date = new CalendarDate(2026, 6, 12);
	const previous = limitPlaceholder(date.set({ year: 2025 }), start, end);
	assert.equal(previous.toString(), '2025-10-01');
	assert.deepEqual(navigationOptions(previous, start, end).months, [10, 11, 12]);
	const next = limitPlaceholder(previous.set({ year: 2026 }), start, end);
	assert.equal(next.toString(), '2026-08-30');
	assert.deepEqual(navigationOptions(next, start, end, [9, 8, 7, 1], [2024, 2025, 2026, 2027]), {
		months: [8, 7, 1],
		years: [2025, 2026]
	});
	assert.equal(limitPlaceholder(date, start, end), date);
});

test('navigation handles a single day, one-sided bounds and a leap month', () => {
	const date = new CalendarDate(2024, 2, 29);
	assert.deepEqual(navigationOptions(date, date, date).months, [2]);
	assert.deepEqual(navigationOptions(date, undefined, date).months, [1, 2]);
	assert.deepEqual(navigationOptions(date, date, undefined, [1, 2, 3]).months, [2, 3]);
	const leap = new CalendarDate(new HebrewCalendar(), 5784, 1, 1);
	assert.equal(navigationOptions(leap).months.at(-1), 13);
});

test('timed navigation only offers months reachable at the cursor hour', () => {
	const min = new CalendarDateTime(2026, 1, 31, 17);
	const max = new CalendarDateTime(2026, 3, 1, 10);
	for (const [hour, months] of [
		[9, [2, 3]],
		[12, [2]],
		[18, [1, 2]]
	] as const) {
		const date = new CalendarDateTime(2026, 2, 15, hour);
		assert.deepEqual(navigationOptions(date, min, max).months, months);
		assert.deepEqual(
			navigationOptions(toCalendarDate(date), toCalendarDate(min), toCalendarDate(max)).months,
			[1, 2, 3]
		);
	}
});
