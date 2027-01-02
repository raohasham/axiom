<script lang="ts" generics="T extends Option">
	import VisuallyHidden from './VisuallyHidden.svelte';
	import { Select } from 'bits-ui';
	import SelectParts from '../internal/SelectParts.svelte';

	import type { Option, SelectProps } from '../types.js';

	const availabilityId = $props.id();
	let {
		ref = $bindable(null),
		value = $bindable(''),
		open = $bindable(false),
		items,
		label,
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
		...rest
	}: SelectProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	let options = $derived(items.map(({ label, value, disabled }) => ({ label, value, disabled })));
	let selected = $derived(
		items.find((item) => item.value === value) ??
			(selectedItem?.value === value ? selectedItem : undefined)
	);
	let missing = $derived(!!value && !selected);
	// Retain the owner's key during a refresh but never submit an unresolved ID.
	let submitted = $derived(missing ? '' : value);

	function choose(next: string) {
		if (rest.disabled) return;
		if (next !== value || rest.allowDeselect) {
			value = next === value ? '' : next;
			rest.onValueChange?.(value);
		}
		open = false;
		rest.onOpenChange?.(false);
		ref?.focus({ preventScroll: true });
	}
</script>

<Select.Root
	{...rest}
	type="single"
	items={options}
	bind:value={() => submitted, (next) => (value = next)}
	bind:open
>
	<SelectParts
		bind:ref
		{open}
		{value}
		{items}
		{label}
		required={rest.required}
		{empty}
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
<VisuallyHidden id={availabilityId} aria-live="polite">{missing ? unavailable : ''}</VisuallyHidden>
