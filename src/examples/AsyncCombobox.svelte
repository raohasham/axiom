<script lang="ts">
	import { AsyncCombobox, Button, Checkbox, Field, Stack } from '#lib';

	const people = [
		{ value: 'm1', label: 'Mina Park', team: 'Design' },
		{ value: 's2', label: 'Sam Rivera', team: 'Support', disabled: true },
		{ value: 'a3', label: 'Ari Kim', team: 'Support' },
		{ value: 'j4', label: 'Jo Evans', team: 'Support' },
		{ value: 'd5', label: 'Dani Silva', team: 'Design' }
	];
	let input = $state<HTMLInputElement | null>(null);
	let value = $state(people[0].value);
	let virtual = $state(false);
	let failNext = $state(false);

	// Local stand-in for a directory that can return older searches out of order.
	// With a network service, pass the loader's second argument to fetch as its signal.
	async function search(query: string) {
		const fail = failNext;
		failNext = false;
		await new Promise((resolve) => setTimeout(resolve, query.length === 2 ? 750 : 200));
		if (fail) throw new Error('Directory unavailable');
		return people.filter((person) =>
			[person.label, person.team].some((text) => text.toLowerCase().includes(query.toLowerCase()))
		);
	}
</script>

<form style="width:min(100%,19rem)" onsubmit={(event) => event.preventDefault()}>
	<Stack>
		<Field
			label="Assignee"
			hint="Required. Search by name or team. Try “Support” or “Design”."
			error={value ? undefined : 'Choose an assignee from the results.'}
		>
			{#snippet children(control)}
				<AsyncCombobox
					label="Assignee"
					name="assignee"
					required
					bind:ref={input}
					load={search}
					selectedItem={people[0]}
					bind:value
					{virtual}
					minChars={2}
					prompt="Type at least two characters"
					placeholder="Find a teammate…"
					inputProps={control}
				>
					{#snippet option(person)}
						<span>{person.label}</span>
						<small>{person.team}</small>
					{/snippet}
				</AsyncCombobox>
			{/snippet}
		</Field>
		<label><Checkbox bind:checked={virtual} /> Virtualize options</label>
		<label><Checkbox bind:checked={failNext} /> Fail next search</label>
		<Button
			variant="outline"
			size="sm"
			disabled={!value}
			onclick={() => {
				value = '';
				input?.focus();
			}}
		>
			Clear assignee
		</Button>
	</Stack>
</form>
