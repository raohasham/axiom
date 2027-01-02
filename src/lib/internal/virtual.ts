import type { Option } from '../types.js';

// Work in collection order, even when most of the options have no DOM nodes.
export function moveOption(
	items: readonly Option[],
	from: number,
	step: 1 | -1,
	loop: boolean,
	count = 1
) {
	let result = from;
	for (let n = 0; n < count; n++) {
		let index = result;
		for (let i = 0; i < items.length; i++) {
			index += step;
			if (index < 0 || index >= items.length) {
				if (!loop) return result >= items.length ? -1 : result;
				index = step > 0 ? 0 : items.length - 1;
			}
			const item = items[index];
			if (item && !item.disabled) {
				result = index;
				break;
			}
		}
		if (result === from) break;
	}
	return result >= items.length ? -1 : result;
}

export function matchOption(items: readonly Option[], from: number, query: string) {
	const prefix = query.toLowerCase();
	for (let i = 1; i <= items.length; i++) {
		const index = (from + i + items.length) % items.length;
		const item = items[index];
		if (item && !item.disabled && item.label.toLowerCase().startsWith(prefix)) return index;
	}
	return -1;
}

export function optionWindow(start: number, end: number, active: number) {
	const indices = Array.from({ length: end - start }, (_, i) => start + i);
	// Keep aria-activedescendant valid when a pointer scrolls away from the keyboard cursor.
	if (active >= 0 && active < start) indices.unshift(active);
	if (active >= end) indices.push(active);
	return indices;
}
