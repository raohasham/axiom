import { test } from 'node:test';
import assert from 'node:assert/strict';
import { visibleRange, sortRows } from '../src/lib/internal/collections.ts';
import type { Column } from '../src/lib/types.ts';

test('viewport bounds count partially visible items and clamp extremes', () => {
	assert.deepEqual(visibleRange(0, 25, 100, 20, 3), { start: 0, end: 0 });
	assert.deepEqual(visibleRange(100, 41, 100, 20, 1), { start: 1, end: 9 });
	assert.deepEqual(visibleRange(3, 900, 100, 20, 0), { start: 0, end: 3 });
	assert.deepEqual(visibleRange(99, 4000, 100, 20, 4), { start: 90, end: 99 });
	assert.deepEqual(visibleRange(100, -20, 100, 20, -3), { start: 0, end: 5 });
	for (const invalid of [0, -1, Infinity, NaN]) {
		assert.throws(() => visibleRange(9, 0, 100, invalid, 0), RangeError);
		assert.throws(() => visibleRange(9, 0, invalid, 20, 0), RangeError);
	}
});
test('render budget depends on height and overscan rather than total records', () => {
	for (const count of [50, 500, 10000, 1000000]) {
		const { start, end } = visibleRange(count, count * 12, 300, 24, 4);
		assert.ok(end - start <= 22);
		assert.ok(start >= 0 && end <= count);
	}
});
test('sorting is stable, immutable, supports both directions and preserves identity when idle', () => {
	const rows = Object.freeze([
		{ id: 'a', x: 4 },
		{ id: 'b', x: 1 },
		{ id: 'c', x: 4 }
	]);
	const columns: Column<(typeof rows)[number]>[] = [
		{ key: 'x', header: 'Count', value: (r) => r.x, compare: (a, b) => a.x - b.x }
	];
	assert.equal(sortRows(rows, columns), rows);
	assert.equal(sortRows(rows, columns, { key: 'other', direction: 'desc' }), rows);
	assert.deepEqual(
		sortRows(rows, columns, { key: 'x', direction: 'asc' }).map((r) => r.id),
		['b', 'a', 'c']
	);
	assert.deepEqual(
		sortRows(rows, columns, { key: 'x', direction: 'desc' }).map((r) => r.id),
		['a', 'c', 'b']
	);
	assert.deepEqual(
		rows.map((r) => r.id),
		['a', 'b', 'c']
	);
});
