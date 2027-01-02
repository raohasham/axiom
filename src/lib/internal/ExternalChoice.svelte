<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		form,
		name,
		value,
		disabled,
		required,
		control,
		autocomplete
	}: {
		form: string;
		name?: string;
		value: string | string[];
		disabled?: boolean;
		required?: boolean;
		control: HTMLInputElement | HTMLButtonElement | null | undefined;
		autocomplete?: HTMLInputAttributes['autocomplete'];
	} = $props();
</script>

<!-- Bits UI's generated fields always belong to the nearest form. For an
	explicit owner, mirror only committed IDs, never the draft or result page.
	A native select preserves validation, repeated names and reset defaults. -->
{#if name || required}
	<select
		{form}
		{name}
		{disabled}
		{required}
		{autocomplete}
		multiple={Array.isArray(value)}
		tabindex="-1"
		aria-hidden="true"
		onfocus={() => control?.focus()}
	>
		<!-- Replacing the option also refreshes Firefox's :invalid state when a
			required single choice changes from the empty placeholder to a real ID. -->
		{#each typeof value === 'string' ? [value] : value as key (key)}
			<option value={key} selected>{key}</option>
		{/each}
	</select>
{/if}

<style>
	select {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		clip-path: inset(50%);
		pointer-events: none;
	}
</style>
