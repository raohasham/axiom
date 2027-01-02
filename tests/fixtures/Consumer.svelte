<script lang="ts">
	import {
		Button,
		Input,
		Calendar,
		NumberInput,
		NativeSelect,
		DataTable,
		Avatar,
		AvatarGroup,
		TagInput,
		CheckboxGroup,
		FileDropzone,
		Select,
		Combobox,
		AsyncCombobox,
		MultiSelect
	} from '#lib';
	import { CalendarDate } from '@internationalized/date';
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
	const updates = [
		{ value: 'sms', label: 'SMS', kind: 'mobile', disabled: true, hidden: true },
		{ value: 'news', label: 'News', kind: 'weekly' },
		{ value: 'alerts', label: 'Alerts', kind: 'daily' }
	] as const;
	let preferences = $state(['sms', 'news']);
	let pause = $state(false);
	let cancel = $state(false);
	let alternate = $state(false);
	let error = $state(false);
	let edits = $state(0);
	let changes = $state(0);
	const letters = [
		{ value: 'a', label: 'Alpha' },
		{ value: 'b', label: 'Bravo' },
		{ value: 'c', label: 'Charlie' }
	];
	let local = $state('a');
	let remote = $state('a');
	let events = $state(0);
	let saving = $state(false);
	let loading = $state(false);
	let aborted = $state(false);
	function edited() {
		events++;
	}
	async function lookup(query: string, signal: AbortSignal) {
		if (query === 'slow') {
			aborted = false;
			loading = true;
			signal.addEventListener('abort', () => (aborted = true), { once: true });
			await new Promise((resolve) => setTimeout(resolve, 1100));
			loading = false;
			return [letters[2]];
		}
		return letters.filter((item) => item.label.startsWith(query));
	}
	let destination = $state('travel');
	let attachments = $state<FileList>();
	let fileChanges = $state(0);
	let tagChanges = $state(0);
	let uploads = $state<string[]>([]);
	let validity = $state<string[]>([]);
	let revision = $state('Bravo');
	let remoteId = $state('');
	let valueEvents = $state(0);
	let itemEvents = $state(0);
	let deselect = $state(false);
	const directory = async () => [{ value: 'b', label: revision }];
	const batches = [
		[4, 2],
		[3, 1]
	];
	let batch = $state(1);
	let ids = $state<number[]>([2]);
	let emptyBatch = $state(false);
	let editsToRows = $state(0);
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
	let quantity = $state<number>();
	let count = $state('1');
	let documents = $state<FileList>();
	let canceled = $state(false);
	let autoForm: HTMLFormElement;
	let notifications = $state<string[]>([]);
	let bubble = $state(false);
	let partLocked = $state(false);
	let controlOwner = $state<string>();
	let choiceKey = $state('a');
	let keys = $state(['a']);
	// Adapters can carry extra own properties through structural typing.
	const adapter: { class: string } = Object.assign(
		{ class: 'adapter' },
		{ type: 'file', name: 'draft', readonly: true, required: true }
	);
	const booked = new CalendarDate(2026, 6, 12);
	let viewing = $state.raw(booked);
	let chosenDate = $state.raw(booked);
	let minDate = $state.raw(new CalendarDate(2025, 10, 1));
	let maxDate = $state.raw(new CalendarDate(2026, 8, 30));
	const filtered = [
		{ label: 'Alpha', value: 'a' },
		{ label: 'Beta', value: 'b' },
		{ label: 'Bravo', value: 'c' }
	];
	let confirmed = $state('');
	let refsMounted = $state(true);
	let buttonRef = $state<HTMLButtonElement>();
	let inputRef = $state<HTMLInputElement | null>(null);
	let choiceRef = $state<HTMLButtonElement>();
	let comboRef = $state<HTMLInputElement>();
	let initialChoice = $state<string>();
	let initialQuery = $state<string>();
	let initialGroup = $state<string[]>();
	let showing = $state(false);
</script>

<div data-ready={ready}>
	<AvatarGroup {people} label="Team" />
	<Avatar name="Explicit" data-explicit="kept" />
	<form id="codes" onreset={(event) => event.preventDefault()}>
		<TagInput
			name="codes"
			label="Codes"
			required
			pattern="[A-Z]+"
			onValueChange={() => changes++}
		/>
		<button type="reset">Cancel code reset</button>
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

<form
	id="updates"
	onreset={(event) => {
		if (cancel) event.preventDefault();
	}}
>
	<button type="reset">Reset messages</button>
</form>
<form id="other"></form>
<label><input type="checkbox" bind:checked={cancel} /> Cancel reset</label>
<label><input type="checkbox" bind:checked={pause} /> Pause messages</label>
<label><input type="checkbox" bind:checked={alternate} /> Move to another form</label>
<label><input type="checkbox" bind:checked={error} /> Server error</label>
<CheckboxGroup
	form={alternate ? 'other' : 'updates'}
	legend="Notifications"
	items={updates}
	name="messages"
	bind:value={preferences}
	disabled={pause}
	orientation="horizontal"
	required
	requiredLabel="Choose one"
	requiredMessage="Choose a channel."
	error={error ? 'Please update your account.' : undefined}
	onValueChange={() => edits++}
>
	{#snippet option(item, checked)}{item.label} {item.kind} {checked ? 'on' : 'off'}{/snippet}
</CheckboxGroup>
<span id="preferences">{preferences.join(',')}</span><span id="edits">{edits}</span>

<form
	id="letters"
	onsubmit={(event) => event.preventDefault()}
	onreset={() => {
		local = 'a';
		remote = 'a';
	}}
>
	<fieldset id="saving" disabled={saving}>
		<legend>
			Letters <Select label="Exception" name="exception" items={letters} value="a" {virtual} />
		</legend>
		<Select
			label="Single"
			name="single"
			items={letters}
			value="a"
			{virtual}
			onValueChange={edited}
		/>
		<MultiSelect
			label="Multiple"
			name="multiple"
			items={letters}
			value={['a']}
			{virtual}
			onValueChange={edited}
		/>
		<Combobox
			label="Local"
			name="local"
			items={letters}
			bind:value={local}
			{virtual}
			onValueChange={edited}
		/>
		<AsyncCombobox
			label="Remote"
			name="remote"
			selectedItem={letters[0]}
			load={lookup}
			debounce={0}
			bind:value={remote}
			{virtual}
			onValueChange={edited}
		/>
	</fieldset>
</form>
<button onclick={() => (saving = !saving)}>Toggle saving</button>
<span id="events">{events}</span>
<span id="request" data-aborted={aborted}>{loading ? 'loading' : 'idle'}</span>

<form id="travel"></form>
<form id="alternate"></form>
<form id="container">
	<Select
		label="Manager"
		name="manager"
		required
		items={letters}
		triggerProps={{ form: destination }}
		{virtual}
	/>
	<MultiSelect
		label="People"
		name="people"
		required
		items={letters}
		triggerProps={{ form: destination }}
		{virtual}
	/>
	<Combobox
		label="Agent"
		name="agent"
		required
		items={letters}
		inputProps={{ form: destination }}
		{virtual}
	/>
</form>
<AsyncCombobox
	label="Directory entry"
	name="directory"
	required
	load={lookup}
	debounce={0}
	form={destination}
	inputProps={{ form: 'container' }}
	{virtual}
/>
<button onclick={() => (destination = destination === 'travel' ? 'alternate' : 'travel')}>
	Move choices
</button>

<form id="identity"></form>
<FileDropzone
	name="portrait"
	form="identity"
	label="Portrait"
	bind:files={attachments}
	accept="image/*"
	required
	onchange={() => fileChanges++}
>
	{#snippet file(item, index)}
		{index + 1}. {item.name}
	{/snippet}
</FileDropzone>
<button onclick={() => (attachments = new DataTransfer().files)}>Clear portrait</button>
<span id="file-state">{attachments?.length ?? 0}/{fileChanges}</span>

<form
	id="upload-now"
	onsubmit={(event) => {
		event.preventDefault();
		const docs = new FormData(event.currentTarget).getAll('docs');
		uploads.push(docs.map((entry) => (typeof entry === 'string' ? entry : entry.name)).join(','));
	}}
>
	<FileDropzone
		label="Quick upload"
		name="docs"
		required
		multiple
		maxFiles={2}
		accept=".pdf"
		oninput={(event) => validity.push('input-' + event.currentTarget.validity.valid)}
		onchange={(event) => {
			validity.push('change-' + event.currentTarget.validity.valid);
			event.currentTarget.form?.requestSubmit();
		}}
	/>
	<span data-uploads>{uploads.join('|')}</span>
	<span data-validity>{validity.join(',')}</span>
</form>

<form id="minimum">
	<TagInput
		label="Topics"
		name="topics"
		required
		minlength={3}
		onValueChange={() => tagChanges++}
	/>
	<span data-count>{tagChanges}</span>
</form>

<form id="directory" onsubmit={(e) => e.preventDefault()}>
	<AsyncCombobox
		name="employee"
		label="Employee"
		required
		load={directory}
		debounce={0}
		bind:value={remoteId}
		{virtual}
		allowDeselect={deselect}
		onValueChange={() => valueEvents++}
		onItemChange={() => itemEvents++}
	/>
	<span data-calls>{remoteId}/{valueEvents}/{itemEvents}</span>
</form>
<button onclick={() => (revision = 'New Bravo')}>Rename employee</button>
<button onclick={() => (remoteId = 'b')}>Load unresolved ID</button>
<label><input type="checkbox" bind:checked={deselect} /> Allow clearing employee</label>

<DataTable
	caption="Server tasks"
	rows={emptyBatch ? [] : batches[batch - 1]}
	rowKey={(id) => id}
	columns={[{ key: 'task', header: 'Task', value: (id) => 'Task ' + id, compare: (a, b) => a - b }]}
	selection={{
		rowLabel: (id) => 'Choose task ' + id,
		isDisabled: (id) => id === 2,
		pageLabel: 'Toggle page'
	}}
	bind:selectedKeys={ids}
	onSelectionChange={(keys) => {
		editsToRows++;
		keys.forEach((key) => key.toFixed());
	}}
	pagination={{
		pageSize: 2,
		totalRows: emptyBatch ? 0 : 4,
		previousLabel: 'Back',
		nextLabel: 'Forward'
	}}
	bind:page={batch}
>
	{#snippet empty()}No tasks yet{/snippet}
</DataTable>
<span id="task-state">{ids.join(',')}/{editsToRows}</span>
<button onclick={() => (emptyBatch = !emptyBatch)}>Filter tasks</button>

<form id="numbers">
	<NumberInput name="quantity" aria-label="Quantity" bind:value={quantity} />
	<span id="quantity">{String(quantity)}</span>
	<NativeSelect aria-label="Count" name="count" bind:value={count}>
		<option value="">None</option>
		<option value="1" selected>One</option>
		<option value={2}>Two</option>
	</NativeSelect>
	<span id="count">{typeof count}/{count}</span>
	<button
		type="button"
		onclick={() => {
			count = '2';
			quantity = 14;
		}}
	>
		Set numbers
	</button>
	<button type="reset">Reset numbers</button>
</form>
<form
	id="duplicates"
	onreset={(event) => {
		if (canceled) event.preventDefault();
	}}
>
	<FileDropzone
		label="Supporting files"
		name="documents"
		multiple
		maxBytes={4}
		bind:files={documents}
	/>
	<span id="documents">{documents?.length ?? 0}</span>
	<button type="button" onclick={() => (canceled = !canceled)}>Toggle reset prevention</button>
	<button type="reset">Reset files</button>
</form>
<form
	id="autosave"
	bind:this={autoForm}
	onchange={() => {
		if (bubble) autoForm.requestSubmit();
	}}
	onsubmit={(event) => {
		event.preventDefault();
		notifications.push(new FormData(autoForm).getAll('topic').join(','));
	}}
>
	<CheckboxGroup
		legend="Autosave topics"
		name="topic"
		items={letters}
		required
		value={['b']}
		onValueChange={() => {
			if (!bubble) autoForm.requestSubmit();
		}}
	/>
	<output>{JSON.stringify(notifications)}</output>
	<button type="button" onclick={() => (bubble = true)}>Use bubbling change</button>
</form>

<form id="part-external"></form>
<form id="part-local">
	<Select
		label="Project"
		form={controlOwner}
		items={letters}
		name="project"
		required
		value={choiceKey}
		triggerProps={{ disabled: partLocked }}
	/>
	<MultiSelect
		label="Projects"
		form={controlOwner}
		items={letters}
		name="projects"
		required
		value={keys}
		triggerProps={{ disabled: partLocked }}
	/>
	<Combobox
		label="Project search"
		form={controlOwner}
		items={letters}
		name="search"
		required
		value={choiceKey}
		inputProps={{ ...adapter, disabled: partLocked }}
	/>
	<AsyncCombobox
		label="Project directory"
		form={controlOwner}
		load={lookup}
		name="lookup"
		required
		selectedItem={letters[0]}
		value={choiceKey}
		inputProps={{ ...adapter, disabled: partLocked }}
	/>
</form>
<button onclick={() => (partLocked = !partLocked)}>Toggle part lock</button>
<button
	onclick={() => {
		choiceKey = '';
		keys = [];
	}}
>
	Clear part values
</button>
<button onclick={() => (controlOwner = 'part-external')}>Assign part owner</button>

<div id="booking">
	<Calendar
		navigation="select"
		calendarLabel="Booking"
		locale="en-US"
		bind:placeholder={viewing}
		bind:value={chosenDate}
		minValue={minDate}
		maxValue={maxDate}
	/>
	<span id="dates">{viewing.toString()}/{chosenDate.toString()}</span>
	<button
		onclick={() => {
			minDate = new CalendarDate(2026, 8, 5);
			maxDate = new CalendarDate(2026, 9, 1);
		}}
	>
		August only
	</button>
	<button
		onclick={() => {
			minDate = new CalendarDate(2026, 1, 1);
			maxDate = new CalendarDate(2026, 12, 31);
		}}
	>
		Expand availability
	</button>
	<button
		onclick={() => {
			minDate = new CalendarDate(2026, 1, 1);
			maxDate = new CalendarDate(2026, 4, 25);
		}}
	>
		Through April
	</button>
</div>
<form id="filtered">
	<Combobox
		name="filter"
		label="Filtered person"
		items={filtered}
		value="a"
		{virtual}
		onValueChange={(key) => (confirmed = key)}
	/>
	<span id="confirmed">{confirmed}</span>
</form>

<section aria-label="Binding lifecycle">
	{#if refsMounted}
		<Button bind:ref={buttonRef}>Save settings</Button>
		<Input aria-label="Setting" bind:ref={inputRef} />
		<Select
			label="Setting choice"
			items={letters}
			bind:value={initialChoice}
			bind:ref={choiceRef}
			bind:open={showing}
		/>
		<Combobox
			label="Setting lookup"
			items={letters}
			bind:value={initialQuery}
			bind:ref={comboRef}
		/>
		<MultiSelect label="Setting list" items={letters} bind:value={initialGroup} />
	{/if}
	<button onclick={() => buttonRef?.focus()}>Focus save</button>
	<button onclick={() => choiceRef?.focus()}>Focus choice</button>
	<button onclick={() => (refsMounted = !refsMounted)}>Toggle controls</button>
	<span id="ref-count">{[buttonRef, inputRef, choiceRef, comboRef].filter(Boolean).length}</span>
	<span id="ref-values">
		{initialChoice ?? '-'}/{initialQuery ?? '-'}/{initialGroup?.join() ?? '-'}
	</span>
</section>
