<script lang="ts" generics="T extends Option">
	import { untrack, type Snippet } from 'svelte';
	import type { Option, VirtualOptions } from '../types.js';
	import { visibleRange } from './collections.js';
	import { moveOption, matchOption, optionWindow } from './virtual.js';

	const id = $props.id();
	let {
		items,
		value,
		virtual,
		option,
		choose,
		loop,
		editable,
		filtering,
		center,
		empty
	}: {
		items: readonly T[];
		value: string | string[];
		virtual: true | VirtualOptions;
		option?: Snippet<[T, boolean]>;
		choose: (next: string) => void;
		loop?: boolean;
		editable?: boolean;
		filtering?: boolean;
		center?: boolean;
		empty: string;
	} = $props();

	let settings = $derived(virtual === true ? {} : virtual);
	let row = $derived(settings.rowHeight ?? 40);
	let height = $derived(settings.height ?? 240);
	let scroll = $state(0);
	let viewport: HTMLDivElement;
	let measured = $state(0);
	let range = $derived(visibleRange(items.length, scroll, height, row, settings.overscan ?? 3));
	// Multi-select stays open on selection. Adding an item must not move its cursor.
	const lastSelection = untrack(() => (typeof value === 'string' ? undefined : value.at(-1)));
	let initial = $derived(typeof value === 'string' ? value : lastSelection);
	// Keep the cursor by identity. The index is a fast path for ordinary keystrokes.
	let cursor = $state.raw<{ key: string; index: number; pointer: boolean }>();
	function highlight(index: number, pointer = false) {
		const item = items[index];
		cursor = item && !item.disabled ? { key: item.value, index, pointer } : undefined;
	}
	let active = $derived.by(() => {
		if (cursor) {
			const { key, index } = cursor;
			const position =
				items[index]?.value === key ? index : items.findIndex((item) => item.value === key);
			const current = items[position];
			if (current && !current.disabled) return position;
		}
		const selected = filtering
			? -1
			: items.findIndex((item) => !item.disabled && item.value === initial);
		return selected >= 0 ? selected : moveOption(items, -1, 1, false);
	});
	// When an edit removes the highlighted result, adopt the visible fallback.
	// A refresh or reorder that still contains the key leaves it untouched.
	$effect.pre(() => {
		if (editable && filtering && cursor && items[active]?.value !== cursor.key) highlight(active);
	});
	let visible = $derived.by(() => {
		const rows: { item: T; index: number }[] = [];
		for (const index of optionWindow(range.start, range.end, active)) {
			const item = items[index];
			if (item) rows.push({ item, index });
		}
		return rows;
	});
	let buffer = '',
		lastKey = 0;

	export function activeId() {
		return active < 0 ? undefined : id + '-' + active;
	}
	function reveal(index: number) {
		if (index < 0 || !measured) return;
		const top = row * index;
		const offset = viewport.scrollTop;
		if (center) viewport.scrollTop = top - (measured - row) / 2;
		else if (top < offset) viewport.scrollTop = top;
		else if (top + row > offset + measured) viewport.scrollTop = top + row - measured;
		// The scroll event updates the rendered range. The active row is always mounted.
	}
	// Initial selection, filtered data, and re-positioned popups need a visible cursor.
	// Pointer hover must never reposition the list.
	$effect(() => {
		items;
		initial;
		measured;
		row;
		const target = active;
		if (cursor?.pointer && target === cursor.index && items[target]?.value === cursor.key) return;
		untrack(() => reveal(target));
	});

	export function keydown(event: KeyboardEvent) {
		if (
			event.defaultPrevented ||
			event.isComposing ||
			event.metaKey ||
			event.ctrlKey ||
			event.altKey
		)
			return;
		const key = event.key;
		const now = event.timeStamp;
		if (now - lastKey > 700 || key.length > 1) buffer = '';
		if (key === 'Enter' || (!editable && key === ' ' && !buffer)) {
			event.preventDefault();
			const item = items[active];
			if (item && !item.disabled) choose(item.value);
			return;
		}
		const page = Math.max(1, Math.floor((measured || height) / row));
		let next = active;
		if (key === 'ArrowDown' || key === 'PageDown')
			next = moveOption(items, active, 1, !!loop, key === 'ArrowDown' ? 1 : page);
		else if (key === 'ArrowUp' || key === 'PageUp')
			next = moveOption(items, active, -1, !!loop, key === 'ArrowUp' ? 1 : page);
		else if (!editable && key === 'Home') next = moveOption(items, -1, 1, false);
		else if (!editable && key === 'End') next = moveOption(items, items.length, -1, false);
		else if (!editable && key.length === 1) {
			lastKey = now;
			buffer = buffer === key ? key : buffer + key;
			next = matchOption(items, buffer.length === 1 ? active : active - 1, buffer);
		} else return;
		event.preventDefault();
		if (next >= 0) {
			highlight(next);
			reveal(next);
		}
	}
</script>

<div
	bind:this={viewport}
	bind:clientHeight={measured}
	data-part="virtual-viewport"
	style:height={items.length ? Math.min(items.length * row, height) + 'px' : 'auto'}
	style:overflow-y="auto"
	style:overscroll-behavior="contain"
	onscroll={(event) => (scroll = event.currentTarget.scrollTop)}
>
	{#if items.length}
		<div role="presentation" style:position="relative" style:height={items.length * row + 'px'}>
			{#each visible as { item, index } (item.value)}
				{const selected = $derived(
					typeof value === 'string' ? item.value === value : value.includes(item.value)
				)}
				<!-- svelte-ignore a11y_click_events_have_key_events (Keyboard interaction stays on the combobox via aria-activedescendant.) -->
				<div
					id={id + '-' + index}
					role="option"
					tabindex="-1"
					aria-posinset={index + 1}
					aria-setsize={items.length}
					aria-selected={selected}
					aria-disabled={item.disabled || undefined}
					data-disabled={item.disabled ? '' : undefined}
					data-highlighted={index === active ? '' : undefined}
					style:position="absolute"
					style:inset-inline="0"
					style:top={index * row + 'px'}
					style:height={row + 'px'}
					style:box-sizing="border-box"
					style:overflow="hidden"
					onmousedown={(event) => event.preventDefault()}
					onpointermove={(event) => {
						// WebKit emits stationary mouse moves as keyboard scrolling replaces rows.
						if (
							event.pointerType === 'mouse' &&
							(event.movementX || event.movementY) &&
							!item.disabled
						)
							highlight(index, true);
					}}
					onclick={() => {
						if (!item.disabled) choose(item.value);
					}}
				>
					{#if option}{@render option(item, selected)}{:else}{item.label}{/if}
				</div>
			{/each}
		</div>
	{:else}<div role="option" aria-disabled="true" aria-selected="false">{empty}</div>{/if}
</div>
