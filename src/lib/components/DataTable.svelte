<script lang="ts" generics="T, K extends string | number = string | number">
	import type { DataTableProps } from '../types.js';
	import { sortRows } from '../internal/collections.js';
	import { pageWindow, updateSelection } from '../internal/table.js';

	let {
		ref = $bindable(null),
		rows,
		columns,
		rowKey,
		sort = $bindable(),
		onSortChange,
		manualSort,
		selection,
		selectedKeys = $bindable([]),
		onSelectionChange,
		pagination,
		page = $bindable(1),
		onPageChange,
		empty,
		caption,
		...rest
	}: DataTableProps<T, K> = $props();

	let remote = $derived(pagination?.totalRows !== undefined);
	let ordered = $derived((manualSort ?? remote) ? rows : sortRows(rows, columns, sort));
	let range = $derived(
		pagination
			? pageWindow(pagination.totalRows ?? rows.length, page, pagination.pageSize)
			: undefined
	);
	let visible = $derived(range && !remote ? ordered.slice(range.start, range.end) : ordered);

	let selected = $derived(new Set(selectedKeys));
	let eligible = $derived(
		selection ? visible.filter((row) => !selection?.isDisabled?.(row)).map(rowKey) : []
	);
	let count = $derived(eligible.filter((key) => selected.has(key)).length);
	let all = $derived(count > 0 && count === eligible.length);

	function syncMixed(input: HTMLInputElement) {
		input.indeterminate = count > 0 && !all;
	}

	function change(keys: readonly K[], checked: boolean) {
		const next = updateSelection(selected, keys, checked);
		selectedKeys = next;
		onSelectionChange?.(next);
	}

	function go(next: number) {
		if (!range || next < 1 || next > range.pages || next === page) return;
		page = next;
		onPageChange?.(next);
	}

	function toggle(key: string) {
		sort =
			sort?.key !== key
				? { key, direction: 'asc' }
				: sort.direction === 'asc'
					? { key, direction: 'desc' }
					: undefined;
		go(1);
		onSortChange?.(sort);
	}
</script>

<div data-ax="table-scroll">
	<table {...rest} bind:this={ref} data-ax="table">
		<caption>{caption}</caption>
		<thead>
			<tr>
				{#if selection}
					<th scope="col" data-part="selection">
						<input
							type="checkbox"
							data-ax="checkbox"
							aria-label={selection.pageLabel ?? 'Select all available rows on this page'}
							checked={all}
							defaultChecked={all}
							disabled={!eligible.length}
							{@attach syncMixed}
							onchange={(event) => change(eligible, event.currentTarget.checked)}
						/>
					</th>
				{/if}
				{#each columns as column (column.key)}
					{const active = $derived(sort?.key === column.key)}
					<th
						scope="col"
						style:text-align={column.align}
						aria-sort={active
							? sort?.direction === 'asc'
								? 'ascending'
								: 'descending'
							: undefined}
					>
						{#if column.compare}
							<button type="button" onclick={() => toggle(column.key)}>
								{column.header}
								<span aria-hidden="true">
									{active ? (sort?.direction === 'asc' ? '↑' : '↓') : '↕'}
								</span>
							</button>
						{:else}{column.header}{/if}
					</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each visible as row (rowKey(row))}
				{const key = $derived(rowKey(row))}
				{const checked = $derived(!!selection && selected.has(key))}
				<tr data-selected={checked || undefined}>
					{#if selection}
						<td data-part="selection">
							<input
								type="checkbox"
								data-ax="checkbox"
								aria-label={selection.rowLabel(row)}
								{checked}
								defaultChecked={checked}
								disabled={selection.isDisabled?.(row)}
								onchange={(event) => change([key], event.currentTarget.checked)}
							/>
						</td>
					{/if}
					{#each columns as column (column.key)}
						<td style:text-align={column.align}>
							{#if column.cell}{@render column.cell(row)}{:else}{column.value(row)}{/if}
						</td>
					{/each}
				</tr>
			{:else}
				<tr>
					<td colspan={columns.length + (selection ? 1 : 0)}>
						{#if empty}{@render empty()}{:else}No results{/if}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

{#if selection || pagination}
	<div data-ax="table-controls">
		{#if selection}
			<span role="status">{selection.summary?.(selected.size) ?? selected.size + ' selected'}</span>
		{/if}
		{#if pagination && range}
			{const current = $derived(range.page)}
			<nav aria-label={pagination.label ?? caption + ' pages'}>
				<button type="button" aria-disabled={range.page === 1} onclick={() => go(current - 1)}>
					{pagination.previousLabel ?? 'Previous'}
				</button>
				<span role="status">
					{pagination.summary?.(range.page, range.pages) ??
						'Page ' + range.page + ' of ' + range.pages}
				</span>
				<button
					type="button"
					aria-disabled={range.page === range.pages}
					onclick={() => go(current + 1)}
				>
					{pagination.nextLabel ?? 'Next'}
				</button>
			</nav>
		{/if}
	</div>
{/if}
