<script lang="ts">
	import { Calendar } from 'bits-ui';
	import type { DateValue } from '@internationalized/date';
	import type { Snippet } from 'svelte';
	type Props = Omit<
		Extract<Calendar.RootProps, { type: 'single' }>,
		'type' | 'children' | 'child'
	> & { day?: Snippet<[DateValue]> };
	let {
		ref = $bindable(null),
		value = $bindable(),
		placeholder = $bindable(),
		day,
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
			<Calendar.PrevButton>‹</Calendar.PrevButton><Calendar.Heading /><Calendar.NextButton>
				›
			</Calendar.NextButton>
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
