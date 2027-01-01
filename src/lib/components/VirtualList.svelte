<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	import { visibleRange } from '../internal/collections.js';
	type Props = ElementProps<
		'div',
		{
			items: readonly T[];
			itemKey: (item: T) => string | number;
			rowHeight: number;
			height: number;
			overscan?: number;
			children: Snippet<[T, number]>;
			label: string;
		}
	>;
	let {
		ref = $bindable(null),
		items,
		itemKey,
		label,
		rowHeight,
		height,
		tabindex = 0,
		overscan = 4,
		children,
		onscroll,
		...rest
	}: Props = $props();
	let scroll = $state(0);
	let range = $derived(visibleRange(items.length, scroll, height, rowHeight, overscan));
	let visible = $derived(items.slice(range.start, range.end));
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (The scrolling region must be reachable without a pointer.) -->
<div
	{...rest}
	bind:this={ref}
	role="region"
	{tabindex}
	aria-label={label}
	data-ax="virtual-list"
	style:overflow="auto"
	style:height={height + 'px'}
	onscroll={(event) => {
		scroll = event.currentTarget.scrollTop;
		onscroll?.(event);
	}}
>
	<div role="list" style:height={items.length * rowHeight + 'px'} style:position="relative">
		{#each visible as item, i (itemKey(item))}
			{const index = $derived(i + range.start)}
			<div
				role="listitem"
				aria-setsize={items.length}
				aria-posinset={index + 1}
				style:position="absolute"
				style:inset-inline="0"
				style:top={index * rowHeight + 'px'}
				style:height={rowHeight + 'px'}
			>
				{@render children(item, index)}
			</div>
		{/each}
	</div>
</div>
