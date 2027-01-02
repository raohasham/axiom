<script lang="ts">
	import { limitPlaceholder, navigationOptions } from '../internal/calendar.js';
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
		ref = $bindable(),
		value = $bindable(),
		placeholder = $bindable(),
		onPlaceholderChange,
		day,
		navigation = 'buttons',
		monthProps,
		yearProps,
		previousProps,
		nextProps,
		...rest
	}: Props = $props();

	// Bits UI's month/year selects use DateValue.set without checking min/max.
	// Bound the navigation cursor before exposing it to either binding channel.
	function constrain(date: DateValue) {
		return navigation === 'select' ? limitPlaceholder(date, rest.minValue, rest.maxValue) : date;
	}
	// Availability can change without a navigation event. Reconcile only
	// the cursor, never the user's selected value.
	let bounded = $derived(placeholder && constrain(placeholder));
	$effect.pre(() => {
		if (bounded && placeholder && bounded.compare(placeholder) !== 0) {
			placeholder = bounded;
			onPlaceholderChange?.(bounded);
		}
	});
</script>

<Calendar.Root
	weekdayFormat="short"
	{...rest}
	type="single"
	bind:value
	bind:placeholder={() => bounded, (next) => (placeholder = next && constrain(next))}
	onPlaceholderChange={(next) => onPlaceholderChange?.(constrain(next))}
	bind:ref={() => ref ?? null, (node) => (ref = node)}
	data-ax="calendar"
>
	{#snippet children({ months, weekdays })}
		<Calendar.Header>
			<Calendar.PrevButton {...previousProps}>‹</Calendar.PrevButton>
			{#if navigation === 'select' && months[0]}
				{const cursor = $derived(bounded ?? months[0].value)}
				{const options = $derived(
					navigationOptions(
						cursor,
						rest.minValue,
						rest.maxValue,
						monthProps?.months,
						yearProps?.years
					)
				)}
				<Calendar.Heading data-part="hidden-heading" />
				<div data-part="date-selects">
					<Calendar.MonthSelect
						{...monthProps}
						months={options.months}
						disabled={rest.disabled || monthProps?.disabled || !options.months.length}
					/>
					<Calendar.YearSelect
						{...yearProps}
						years={options.years?.length === 0 ? [cursor.year] : options.years}
						disabled={rest.disabled || yearProps?.disabled || options.years?.length === 0}
					/>
				</div>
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
						{#each month.weeks as week (week[0]?.toString() ?? week)}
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
