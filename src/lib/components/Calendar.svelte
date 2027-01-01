<script lang="ts">
	import { Calendar } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import type { Snippet } from 'svelte';
	type Props = Omit<
		Extract<Calendar.RootProps, { type: 'single' }>,
		'type' | 'children' | 'child'
	> & {
		day?: Snippet<[DateValue]>;
		navigation?: 'buttons' | 'select';
		monthProps?: Calendar.MonthSelectProps;
		yearProps?: Calendar.YearSelectProps;
		previousProps?: Calendar.PrevButtonProps;
		nextProps?: Calendar.NextButtonProps;
	};
	let {
		ref = $bindable(null),
		value = $bindable(),
		placeholder = $bindable(),
		day,
		navigation = 'buttons',
		monthProps,
		yearProps,
		previousProps,
		nextProps,
		...rest
	}: Props = $props();
</script>

<Calendar.Root
	weekdayFormat="short"
	{...rest}
	type="single"
	bind:value
	bind:placeholder
	bind:ref
	data-ax="calendar"
>
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton {...previousProps}>‹</Calendar.PrevButton>
			{#if navigation === 'select'}
				<Calendar.Heading data-part="hidden-heading" />
				<Calendar.MonthSelect disabled={rest.disabled} {...monthProps} />
				<Calendar.YearSelect disabled={rest.disabled} {...yearProps} />
			{:else}<Calendar.Heading />{/if}
			<Calendar.NextButton {...nextProps}>›</Calendar.NextButton>
		</Calendar.Header>
		<div data-part="months">
			{#each months as month (month.value.toString())}
				<Calendar.Grid>
					<Calendar.GridHead>
						<Calendar.GridRow>
							{#each weekdays as weekday, i (i)}<Calendar.HeadCell>
									{weekday}
								</Calendar.HeadCell>{/each}
						</Calendar.GridRow>
					</Calendar.GridHead>
					<Calendar.GridBody>
						{#each month.weeks as week (week[0].toString())}
							<Calendar.GridRow>
								{#each week as date (date.toString())}
									<Calendar.Cell {date} month={month.value}>
										<Calendar.Day>
											{#if day}{@render day(date)}{:else}{date.day}{/if}
										</Calendar.Day>
									</Calendar.Cell>
								{/each}
							</Calendar.GridRow>
						{/each}
					</Calendar.GridBody>
				</Calendar.Grid>
			{/each}
		</div>
	{/snippet}
</Calendar.Root>
