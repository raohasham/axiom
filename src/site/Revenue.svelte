<script lang="ts">
	import { Card, Select, Badge } from '#lib';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	const periods = [
		{
			label: 'Last 7 days',
			value: 'week',
			total: '$12,480',
			growth: '18.4%',
			dates: ['Jun 8', 'Jun 10', 'Jun 12', 'Jun 14'],
			points: [91, 85, 89, 74, 78, 54, 47, 53, 40, 61, 66, 45, 49, 35, 21, 28, 11]
		},
		{
			label: 'Last 30 days',
			value: 'month',
			total: '$48,230',
			growth: '12.8%',
			dates: ['May 16', 'May 26', 'Jun 5', 'Jun 14'],
			points: [92, 85, 90, 68, 73, 59, 41, 50, 44, 62, 55, 27, 39, 24, 33, 16, 19]
		},
		{
			label: 'Last 12 months',
			value: 'year',
			total: '$520,170',
			growth: '24.1%',
			dates: ['Jul', 'Oct', 'Jan', 'Apr', 'Jun'],
			points: [95, 65, 85, 72, 60, 63, 55, 32, 44, 28, 34, 7]
		}
	] as const;
	const defaultPeriod = periods[1];
	let range = $state<string>(defaultPeriod.value);
	let period = $derived(periods.find((entry) => entry.value === range) ?? defaultPeriod);
	let path = $derived.by(() => {
		const { points } = period;
		const delta = 320 / (points.length - 1);
		return points.slice(1).reduce((line, y, i) => {
			const middle = (i + 0.5) * delta;
			return (
				line +
				' C ' +
				middle +
				' ' +
				points[i] +
				' ' +
				middle +
				' ' +
				y +
				' ' +
				(i + 1) * delta +
				' ' +
				y
			);
		}, 'M 0 ' + points[0]);
	});
</script>

<Card class="revenue">
	<div class="row">
		<h2>Total revenue</h2>
		<Select label="Revenue period" bind:value={range} items={periods} />
	</div>
	<div class="total" aria-live="polite" aria-atomic="true">
		{period.total}
		<Badge tone="success"><TrendingUp size={14} />+{period.growth}</Badge>
	</div>
	<svg class="plot" viewBox="-5 -1 332 119" preserveAspectRatio="none" aria-hidden="true">
		<defs>
			<linearGradient id="fill" x1="0" x2="0" y1="0" y2="1">
				<stop stop-color="currentColor" stop-opacity=".23" />
				<stop offset="1" stop-color="currentColor" stop-opacity=".01" />
			</linearGradient>
		</defs>
		{#each [10, 44, 78, 112] as y (y)}<path
				d={'M0 ' + y + 'h320'}
				stroke="var(--stroke)"
				stroke-dasharray="3 4"
			/>{/each}
		<path d={path + ' V 115 H 0 Z'} fill="url(#fill)" />
		<path d={path} fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" />
		<circle
			cx="320"
			cy={period.points.at(-1)}
			r="5"
			fill="currentColor"
			stroke="var(--ax-surface)"
			stroke-width="2"
		/>
	</svg>
	<div class="dates" aria-hidden="true">
		{#each period.dates as label (label)}<span>{label}</span>{/each}
	</div>
</Card>

<style>
	.total {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: clamp(28px, 2.6vw, 36px);
		font-weight: 630;
		letter-spacing: -0.055em;
		margin-top: 9px;
	}
	.total :global([data-ax='badge']) {
		letter-spacing: 0;
		padding: 3px 8px;
	}
	.plot {
		width: 100%;
		height: 127px;
		display: block;
		color: var(--demo-ink);
		margin-top: 20px;
	}
	.dates {
		display: flex;
		justify-content: space-between;
		color: var(--muted);
		font-size: 12px;
		margin-top: 9px;
	}
</style>
