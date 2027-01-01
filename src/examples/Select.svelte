<script lang="ts">
	import { Select, Stack, Checkbox } from '#lib';
	let value = $state('svelte');
	const items = [
		{ label: 'Svelte', value: 'svelte', language: 'Svelte' },
		{ label: 'React', value: 'react', language: 'JSX' },
		{ label: 'Vue', value: 'vue', language: 'Vue' },
		{ label: 'Angular', value: 'angular', language: 'TypeScript', disabled: true }
	] as const;
	let large = $state(false);
	let projects = $derived(
		large
			? Array.from({ length: 10000 }, (_, i) => ({
					label: i === 5000 ? 'Zenith' : 'Project ' + (i + 1),
					value: String(i + 1),
					disabled: i === 9998
				}))
			: []
	);
</script>

<Stack style="width:min(100%, 19rem)">
	{#if large}
		<Select label="Project" items={projects} virtual value="6000" name="project" loop />
	{:else}
		<Select label="Framework" bind:value {items} name="framework">
			{#snippet selected(item)}<span>{item.label}</span>{/snippet}
			{#snippet option(item, selected)}
				<span>{item.label}</span>
				{#if !selected}<small>{item.language}</small>{/if}
			{/snippet}
		</Select>
	{/if}
	<label><Checkbox bind:checked={large} /> Try 10,000 projects</label>
</Stack>
