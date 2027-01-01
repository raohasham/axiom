<script lang="ts">
	import { Combobox } from '#lib';
	let value = $state('');
	const items = ['Berlin', 'Kyoto', 'Lisbon', 'London', 'Oslo'].map((label) => ({
		label,
		value: label.toLowerCase()
	}));
</script>

<Combobox {items} bind:value label="City" placeholder="Find a city…" name="city" />
