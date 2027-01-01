<script lang="ts">
	import { Select } from '#lib';
	let value = $state('svelte');
	const items = [
		{ label: 'Svelte', value: 'svelte', language: 'Svelte' },
		{ label: 'React', value: 'react', language: 'JSX' },
		{ label: 'Vue', value: 'vue', language: 'Vue' },
		{ label: 'Angular', value: 'angular', language: 'TypeScript', disabled: true }
	] as const;
</script>

<Select label="Framework" bind:value {items} name="framework">
	{#snippet option(item, selected)}
		<span>{item.label}</span>
		{#if !selected}<small>{item.language}</small>{/if}
	{/snippet}
</Select>
