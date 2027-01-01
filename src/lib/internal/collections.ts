import type { Column, Sort } from '../types.js';

export function sortRows<T>(rows: readonly T[], columns: readonly Column<T>[], sort?: Sort) {
	if (!sort) return rows;
	const compare = columns.find((c) => c.key === sort.key)?.compare;
	if (!compare) return rows;
	const sign = sort.direction === 'asc' ? 1 : -1;
	return [...rows].sort((a, b) => sign * compare(a, b));
}
export function visibleRange(
	length: number,
	scroll: number,
	height: number,
	rowHeight: number,
	overscan: number
) {
	if (!Number.isFinite(rowHeight) || rowHeight <= 0 || !Number.isFinite(height) || height <= 0)
		throw new RangeError('Row and viewport heights must be positive finite numbers');
	const pad = Number.isFinite(overscan) ? Math.max(0, Math.floor(overscan)) : 0;
	const offset = Math.max(0, Math.min(scroll, length * rowHeight - height));
	return {
		start: Math.max(0, Math.floor(offset / rowHeight) - pad),
		end: Math.min(length, Math.ceil((offset + height) / rowHeight) + pad)
	};
}
