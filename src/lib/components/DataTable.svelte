<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';
	import type { Column, ElementProps, Sort } from '../types.js';
	import { sortRows } from '../internal/collections.js';
	type Props = ElementProps<
		'table',
		{
			caption: string;
			columns: readonly Column<T>[];
			rows: readonly T[];
			rowKey: (row: T) => string | number;
			sort?: Sort;
			manualSort?: boolean;
			onSortChange?: (next?: Sort) => void;
			empty?: Snippet;
		}
	>;
	let {
		ref = $bindable(null),
		rows,
		columns,
		rowKey,
		sort = $bindable(),
		onSortChange,
		manualSort = false,
		empty,
		caption,
		...rest
	}: Props = $props();
	let ordered = $derived(manualSort ? rows : sortRows(rows, columns, sort));
	function toggle(key: string) {
		sort =
			sort?.key !== key
				? { key, direction: 'asc' }
				: sort.direction === 'asc'
					? { key, direction: 'desc' }
					: undefined;
		onSortChange?.(sort);
	}
</script>

<div data-ax="table-scroll">
	<table {...rest} bind:this={ref} data-ax="table">
		<caption>{caption}</caption>
		<thead>
			<tr>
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
			{#each ordered as row (rowKey(row))}
				<tr>
					{#each columns as column (column.key)}
						<td style:text-align={column.align}>
							{#if column.cell}{@render column.cell(row)}{:else}{column.value(row)}{/if}
						</td>
					{/each}
				</tr>
			{:else}
				<tr>
					<td colspan={columns.length}>
						{#if empty}{@render empty()}{:else}No results{/if}
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>
