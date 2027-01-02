import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageWindow, updateSelection } from '../src/lib/internal/table.ts';

test('pagination handles partial pages, shrinking results and empty data', () => {
	assert.deepEqual(pageWindow(17, 3, 6), { page: 3, pages: 3, start: 12, end: 17 });
	assert.deepEqual(pageWindow(6, 3, 6), { page: 1, pages: 1, start: 0, end: 6 });
	assert.deepEqual(pageWindow(0, 0, 5), { page: 1, pages: 1, start: 0, end: 0 });
	assert.deepEqual(pageWindow(1000000, 100000, 10), {
		page: 100000,
		pages: 100000,
		start: 999990,
		end: 1000000
	});
	for (const size of [0, -1, NaN, 1.5, Infinity])
		assert.throws(() => pageWindow(8, 1, size), RangeError);
	assert.throws(() => pageWindow(-1, 1, 5), RangeError);
});

test('bulk selection preserves off-page keys, ordering and key types without mutating input', () => {
	const current = new Set<string | number>(['previous', 0, '0', 'archived']);
	assert.deepEqual(updateSelection(current, [0, 'next', 'next'], true), [
		'previous',
		0,
		'0',
		'archived',
		'next'
	]);
	assert.deepEqual(updateSelection(current, [0, 'next'], false), ['previous', '0', 'archived']);
	assert.deepEqual([...current], ['previous', 0, '0', 'archived']);
});
