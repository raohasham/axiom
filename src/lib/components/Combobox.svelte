<script lang="ts" generics="T extends Option">
	import ExternalChoice from '../internal/ExternalChoice.svelte';
	import { blocked, watchChoiceForm } from '../internal/choice-form.js';
	import { Combobox } from 'bits-ui';
	import VisuallyHidden from './VisuallyHidden.svelte';
	import VirtualOptions from '../internal/VirtualOptions.svelte';

	import type { Option, ComboboxProps } from '../types.js';

	const availabilityId = $props.id();
	let {
		ref = $bindable(null),
		value = $bindable(''),
		open = $bindable(false),
		items,
		label,
		form,
		name,
		placeholder,
		empty = 'No results',
		unavailable = 'Selection unavailable',
		inputProps,
		contentProps,
		portalProps,
		virtual = false,
		option,
		filter,
		allowDeselect = false,
		selectedItem,
		onQueryChange,
		resultsLabel,
		onOpenChange,
		onValueChange,
		...rest
	}: ComboboxProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	let owner = $derived(form ?? inputProps?.form ?? undefined);
	let options = $derived(items.map(({ label, value, disabled }) => ({ label, value, disabled })));
	// A new editing session also resets the draft when a parent controls open.
	let draft = $derived<{ text?: string } | null>(open ? {} : null);
	let query = $derived(draft?.text);
	let matches = $derived.by(() => {
		if (filter === false) return items;
		const input = query ?? '';
		const term = input.trim().toLowerCase();
		return term
			? items.filter((item) =>
					filter ? filter(item, input) : item.label.toLowerCase().includes(term)
				)
			: items;
	});
	let selected = $derived(
		items.find((item) => item.value === value) ??
			(selectedItem?.value === value ? selectedItem : undefined)
	);
	let missing = $derived(!!value && !selected);
	// Retain the owner's key during a refresh but never submit an unresolved ID.
	let submitted = $derived(missing ? '' : value);
	let current = $derived(missing ? unavailable : (selected?.label ?? ''));
	// The editable search is transient. Escape must restore the submitted option's label.
	let display = $derived(open ? (query ?? current) : current);
	let windowed = $state<ReturnType<typeof VirtualOptions<T>>>();
	function dismiss() {
		if (!open) return;
		open = false;
		onOpenChange?.(false);
	}
	$effect(() => {
		if (open && ref) return watchChoiceForm(ref, dismiss);
	});

	// Both the Bits UI binding and the virtual renderer commit through this gate.
	function commit(next: string) {
		if (blocked(ref, rest.disabled)) return;
		value = next;
		onValueChange?.(next);
	}
	function choose(next: string) {
		if (blocked(ref, rest.disabled)) return;
		if (next !== value || allowDeselect) commit(next === value ? '' : next);
		dismiss();
		ref?.focus({ preventScroll: true });
	}
</script>

<Combobox.Root
	{...rest}
	name={owner === undefined ? name : undefined}
	type="single"
	items={options}
	inputValue={display}
	{allowDeselect}
	bind:value={() => submitted, commit}
	bind:open
	{onOpenChange}
>
	<Combobox.Input
		{...inputProps}
		form={owner}
		bind:ref
		aria-label={label}
		aria-invalid={missing || inputProps?.['aria-invalid']}
		aria-describedby={missing
			? [inputProps?.['aria-describedby'], availabilityId].filter(Boolean).join(' ')
			: inputProps?.['aria-describedby']}
		aria-required={rest.required || inputProps?.['aria-required']}
		{placeholder}
		data-ax="input"
		onkeydown={(event) => {
			inputProps?.onkeydown?.(event);
			if (virtual && open) windowed?.keydown(event);
		}}
		oninput={(e) => {
			inputProps?.oninput?.(e);
			if (e.defaultPrevented || rest.disabled) return;
			// Paste, speech input and mobile keyboards can edit without a keydown.
			if (!open) {
				open = true;
				onOpenChange?.(true);
			}
			draft = { text: e.currentTarget.value };
			onQueryChange?.(e.currentTarget.value);
		}}
	>
		{#snippet child({ props })}
			<input
				{...props}
				defaultValue={current}
				value={display}
				aria-activedescendant={virtual
					? open
						? windowed?.activeId()
						: undefined
					: (props['aria-activedescendant'] as string | undefined)}
			/>
		{/snippet}
	</Combobox.Input>
	<VisuallyHidden role="status">
		{open ? (matches.length ? resultsLabel?.(matches.length) : empty) : ''}
	</VisuallyHidden>
	<Combobox.Portal {...portalProps}>
		<Combobox.Content aria-label={label} sideOffset={5} {...contentProps} data-ax="options">
			{#if virtual}
				<VirtualOptions
					bind:this={windowed}
					items={matches}
					editable
					filtering={query !== undefined}
					{value}
					{virtual}
					{option}
					{choose}
					{empty}
					loop={rest.loop}
					center={rest.scrollAlignment === 'center'}
				/>
			{:else}<Combobox.Viewport>
					{#each matches as item (item.value)}
						<Combobox.Item value={item.value} label={item.label} disabled={item.disabled}>
							{#if option}{@render option(item, item.value === value)}{:else}{item.label}{/if}
						</Combobox.Item>
					{:else}
						<div role="option" aria-disabled="true" aria-selected="false">{empty}</div>
					{/each}
				</Combobox.Viewport>{/if}
		</Combobox.Content>
	</Combobox.Portal>
</Combobox.Root>
{#if owner !== undefined}
	<ExternalChoice
		form={owner}
		{name}
		value={submitted}
		required={rest.required}
		disabled={rest.disabled}
		control={ref}
	/>
{/if}
<VisuallyHidden id={availabilityId} aria-live="polite">{missing ? unavailable : ''}</VisuallyHidden>
