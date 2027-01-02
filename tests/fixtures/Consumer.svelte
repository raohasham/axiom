<script lang="ts">
	import { Avatar, AvatarGroup, TagInput, Select, Combobox, MultiSelect } from '#lib';
	import { onMount } from 'svelte';
	const people = [
		{ id: 'one', name: 'Sam Bell', department: 'private-team', hidden: true },
		{ id: 'two', name: 'Jo', email: 'jo@example.invalid' }
	];
	const animals = () =>
		['Cat', 'Dog', 'Horse'].map((label) => ({
			label,
			value: label.toLowerCase(),
			disabled: false
		}));
	let items = $state(animals());
	let virtual = $state(false);
	let policy = $state('default');
	let pet = $state('cat');
	let animal = $state('cat');
	let group = $state(['cat']);
	let open = $state(false);
	let calls = $state(0);
	let submits = $state(0);
	let reset = $state('cat');
	let saved = $state(false);
	let selectedItem = $derived(saved ? animals()[0] : undefined);
	function changed() {
		calls++;
	}
	let changes = $state(0);
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<div data-ready={ready}>
	<AvatarGroup {people} label="Team" />
	<Avatar name="Explicit" data-explicit="kept" />
	<form id="codes">
		<TagInput
			name="codes"
			label="Codes"
			required
			pattern="[A-Z]+"
			onValueChange={() => changes++}
		/>
		<span data-count>{changes}</span>
	</form>
</div>

<label><input type="checkbox" bind:checked={virtual} /> Virtual</label>
<label><input type="checkbox" bind:checked={saved} /> Retain record</label>
<select aria-label="Reselection" bind:value={policy}>
	<option value="default">Default</option>
	<option value="true">Allow</option>
	<option value="false">Disallow</option>
</select>
<select aria-label="Reset to" bind:value={reset}>
	<option value="cat">Cat</option><option value="">Empty</option><option value="cancel">
		Cancel
	</option>
</select>
<form
	id="pets"
	onreset={(event) => {
		if (reset === 'cancel') event.preventDefault();
		else pet = reset;
	}}
	onsubmit={(event) => {
		event.preventDefault();
		submits++;
	}}
>
	<Select
		label="Animal"
		name="animal"
		bind:value={animal}
		{items}
		{virtual}
		required
		{selectedItem}
		onValueChange={changed}
	/>
	<Combobox
		label="Pet"
		name="pet"
		bind:value={pet}
		{items}
		{virtual}
		{selectedItem}
		required
		bind:open
		onValueChange={changed}
		{...policy === 'default' ? {} : { allowDeselect: policy === 'true' }}
	/>
	<MultiSelect
		label="Group"
		name="group"
		bind:value={group}
		{items}
		{virtual}
		onValueChange={changed}
	/>
	<button type="reset">Reset pets</button>
</form>
<span id="owner">{animal}/{pet}</span>
<span id="callbacks">{calls}</span>
<span id="submits">{submits}</span>
<button
	onclick={() => {
		open = false;
		pet = 'dog';
	}}
>
	Close and change
</button>
<button onclick={() => (items = [...items])}>Refresh</button>
<button onclick={() => (items = [...items].reverse())}>Reverse</button>
<button onclick={() => (items = items.filter((item) => item.value !== 'cat'))}>Remove cat</button>
<button onclick={() => (items = items.filter((item) => item.value !== 'dog'))}>Remove dog</button>
<button onclick={() => (items[1].disabled = true)}>Disable dog</button>
<button onclick={() => (items = animals())}>Restore</button>
