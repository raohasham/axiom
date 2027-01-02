/** Public page numbers start at one. Empty collections still have an empty first page. */
export function pageWindow(length: number, requested: number, pageSize: number) {
	if (!Number.isSafeInteger(length) || length < 0)
		throw new RangeError('totalRows must be a nonnegative safe integer');
	if (!Number.isSafeInteger(pageSize) || pageSize <= 0)
		throw new RangeError('pageSize must be a positive safe integer');
	const pages = Math.max(1, Math.ceil(length / pageSize));
	const page = Number.isSafeInteger(requested) ? Math.max(1, Math.min(pages, requested)) : 1;
	const start = (page - 1) * pageSize;
	return { page, pages, start, end: Math.min(start + pageSize, length) };
}

/** Only touch the specified keys. Keep prior order, other pages and locked selections. */
export function updateSelection<K extends string | number>(
	current: ReadonlySet<K>,
	keys: readonly K[],
	checked: boolean
) {
	const next = new Set(current);
	for (const key of keys) {
		if (checked) next.add(key);
		else next.delete(key);
	}
	return Array.from(next);
}
