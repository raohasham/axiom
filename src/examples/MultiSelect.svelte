<script lang="ts">
	import { MultiSelect, Checkbox, Stack } from '#lib';
	const items = [
		{ value: 'docs', label: 'Docs' },
		{ value: 'design', label: 'Design' },
		{ value: 'apps', label: 'Apps' },
		{ value: 'archive', label: 'Archive', disabled: true }
	] as const;
	let value = $state(['docs']);
	let virtual = $state(false);
</script>

<form style="width:min(100%,19rem)" onsubmit={(event) => event.preventDefault()}>
	<Stack>
		<MultiSelect
			label="Projects"
			{items}
			bind:value
			{virtual}
			name="projects"
			placeholder="Choose projects"
		/>
		<label><Checkbox bind:checked={virtual} /> Virtualize options</label>
	</Stack>
</form>
