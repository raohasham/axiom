<script lang="ts" generics="T extends Option">
	import ExternalChoice from '../internal/ExternalChoice.svelte';
	import { activeDescendant, blocked, watchChoiceForm } from '../internal/choice-form.js';
	import { Combobox } from 'bits-ui';
	import VisuallyHidden from './VisuallyHidden.svelte';
	import VirtualOptions from '../internal/VirtualOptions.svelte';

	import type { Option, ComboboxProps } from '../types.js';

	const availabilityId = $props.id();
	let {
		ref: forwardedRef = $bindable(),
		value: boundValue = $bindable(),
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
		resolveSelection,
		onReselect,
		onQueryChange,
		resultsLabel,
		onOpenChange,
		onValueChange,
		...rest
	}: ComboboxProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	// Keep the mounted anchor independent of optional props. On older Svelte
	// versions a parent spread update can reset an unbound ref to undefined.
	let ref = $state.raw<HTMLInputElement | null>(null);
	function attachControl(node: HTMLInputElement | null) {
		ref = node;
		forwardedRef = node;
	}
	let value = $derived(boundValue ?? '');
	let disabled = $derived(!!(rest.disabled || inputProps?.disabled));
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
	let selected = $derived.by(() => {
		const record = resolveSelection
			? resolveSelection(value)
			: (items.find((item) => item.value === value) ?? selectedItem);
		return record?.value === value ? record : undefined;
	});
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
		if (blocked(ref, disabled)) return;
		// Bits UI normally closes silently on reselection. When the caller needs
		// the confirmed row, request a toggle and consume it without clearing the ID.
		// A previously unresolved ID can also be explicitly confirmed here.
		if (onReselect && value && (next === value || (!next && !allowDeselect && submitted && open))) {
			const item = matches.find((item) => item.value === value);
			if (item && !item.disabled) onReselect(item);
			if (!next) dismiss();
			return;
		}
		boundValue = next;
		onValueChange?.(next);
		// The primitive keeps its draft open on a toggle. Match virtual clearing.
		if (!next && allowDeselect) dismiss();
	}
	function choose(next: string) {
		if (blocked(ref, disabled)) return;
		if (next !== submitted || allowDeselect || onReselect) commit(next === submitted ? '' : next);
		dismiss();
		ref?.focus({ preventScroll: true });
	}
</script>

<Combobox.Root
	{...rest}
	{disabled}
	name={owner === undefined ? name : undefined}
	type="single"
	items={options}
	inputValue={display}
	allowDeselect={allowDeselect || !!onReselect}
	bind:value={() => submitted, commit}
	bind:open
	{onOpenChange}
>
	<Combobox.Input
		{...inputProps}
		defaultValue={undefined}
		form={owner}
		bind:ref={() => ref, attachControl}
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
			if (e.defaultPrevented || disabled) return;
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
				type={inputProps?.type === 'search' ? 'search' : 'text'}
				name={undefined}
				readonly={false}
				required={false}
				{disabled}
				defaultValue={current}
				value={display}
				aria-activedescendant={virtual
					? open
						? windowed?.activeId()
						: undefined
					: activeDescendant(props['aria-activedescendant'])}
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
					value={submitted}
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
							{#if option}{@render option(item, item.value === submitted)}{:else}{item.label}{/if}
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
		{disabled}
		control={ref}
	/>
{/if}
<VisuallyHidden id={availabilityId} aria-live="polite">{missing ? unavailable : ''}</VisuallyHidden>
