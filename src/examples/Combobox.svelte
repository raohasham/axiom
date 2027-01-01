<script lang="ts">
	import { Combobox, Stack, Checkbox } from '#lib';
	let value = $state('');
	const items = ['Berlin', 'Kyoto', 'Lisbon', 'London', 'Oslo'].map((label) => ({
		label,
		value: label.toLowerCase()
	}));
	let large = $state(false);
	let people = $derived(
		large
			? Array.from({ length: 10000 }, (_, i) => ({
					value: String(i + 1),
					label: 'Customer ' + (i + 1)
				}))
			: []
	);
</script>

<Stack style="width:min(100%,19rem)">
	{#if large}
		<Combobox
			items={people}
			virtual={{ rowHeight: 44, height: 220, overscan: 2 }}
			label="Customer"
			name="customer"
			placeholder="Find a customer…"
		/>
	{:else}
		<Combobox {items} bind:value label="City" placeholder="Find a city…" name="city" />
	{/if}
	<label><Checkbox bind:checked={large} /> Try 10,000 customers</label>
</Stack>
