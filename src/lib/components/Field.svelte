<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ElementProps } from '../types.js';
	const uid = $props.id();
	type Control = { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string };
	let {
		ref = $bindable(null),
		controlId = uid,
		label,
		hint,
		error,
		children,
		...rest
	}: ElementProps<
		'div',
		{
			controlId?: string;
			label: string;
			hint?: string;
			error?: string;
			children: Snippet<[Control]>;
		}
	> = $props();
	let description = $derived(
		[hint && controlId + '-hint', error && controlId + '-error'].filter(Boolean).join(' ') ||
			undefined
	);
</script>

<div {...rest} bind:this={ref} data-ax="field">
	<label for={controlId}>{label}</label>
	{@render children({
		id: controlId,
		'aria-describedby': description,
		'aria-invalid': error ? true : undefined
	})}
	{#if hint}<small id={controlId + '-hint'}>{hint}</small>{/if}
	{#if error}<small role="alert" id={controlId + '-error'}>{error}</small>{/if}
</div>
