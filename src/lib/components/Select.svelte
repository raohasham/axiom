<script lang="ts" generics="T extends Option">
	import ExternalChoice from '../internal/ExternalChoice.svelte';
	import { blocked, watchChoiceForm } from '../internal/choice-form.js';
	import VisuallyHidden from './VisuallyHidden.svelte';
	import { Select } from 'bits-ui';
	import SelectParts from '../internal/SelectParts.svelte';

	import type { Option, SelectProps } from '../types.js';

	const availabilityId = $props.id();
	let {
		ref: forwardedRef = $bindable(),
		value: boundValue = $bindable(),
		open = $bindable(false),
		items,
		label,
		form,
		name,
		placeholder = 'Select…',
		selected: renderSelected,
		selectedItem,
		empty = 'No results',
		unavailable = 'Selection unavailable',
		triggerProps,
		contentProps,
		portalProps,
		virtual = false,
		option,
		onValueChange,
		...rest
	}: SelectProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	// Keep the mounted anchor independent of optional props. On older Svelte
	// versions a parent spread update can reset an unbound ref to undefined.
	let ref = $state.raw<HTMLButtonElement | null>(null);
	function attachControl(node: HTMLButtonElement | null) {
		ref = node;
		forwardedRef = node;
	}
	let value = $derived(boundValue ?? '');
	let disabled = $derived(!!(rest.disabled || triggerProps?.disabled));
	let owner = $derived(form ?? triggerProps?.form ?? undefined);
	let options = $derived(items.map(({ label, value, disabled }) => ({ label, value, disabled })));
	let selected = $derived(
		items.find((item) => item.value === value) ??
			(selectedItem?.value === value ? selectedItem : undefined)
	);
	let missing = $derived(!!value && !selected);
	// Retain the owner's key during a refresh but never submit an unresolved ID.
	let submitted = $derived(missing ? '' : value);

	function dismiss() {
		if (!open) return;
		open = false;
		rest.onOpenChange?.(false);
	}
	$effect(() => {
		if (open && ref) return watchChoiceForm(ref, dismiss);
	});

	// Both the Bits UI binding and the virtual renderer commit through this gate.
	function commit(next: string) {
		if (blocked(ref, disabled)) return;
		boundValue = next;
		onValueChange?.(next);
	}
	function choose(next: string) {
		if (blocked(ref, disabled)) return;
		if (next !== value || rest.allowDeselect) commit(next === value ? '' : next);
		dismiss();
		ref?.focus({ preventScroll: true });
	}
</script>

<Select.Root
	{...rest}
	{disabled}
	name={owner === undefined ? name : undefined}
	type="single"
	items={options}
	bind:value={() => submitted, commit}
	bind:open
>
	<SelectParts
		bind:ref={() => ref, attachControl}
		{open}
		{value}
		{items}
		{label}
		required={rest.required}
		{empty}
		form={owner}
		triggerProps={missing
			? {
					...triggerProps,
					'aria-invalid': true,
					'aria-describedby': [triggerProps?.['aria-describedby'], availabilityId]
						.filter(Boolean)
						.join(' ')
				}
			: triggerProps}
		{contentProps}
		{portalProps}
		{virtual}
		{option}
		{choose}
		loop={rest.loop}
		center={rest.scrollAlignment === 'center'}
	>
		{#if selected && renderSelected}{@render renderSelected(selected)}{:else}{missing
				? unavailable
				: (selected?.label ?? placeholder)}{/if}
	</SelectParts>
</Select.Root>
{#if owner !== undefined}
	<ExternalChoice
		form={owner}
		{name}
		value={submitted}
		required={rest.required}
		{disabled}
		control={ref}
		autocomplete={rest.autocomplete}
	/>
{/if}
<VisuallyHidden id={availabilityId} aria-live="polite">{missing ? unavailable : ''}</VisuallyHidden>
