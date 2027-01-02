<script lang="ts" generics="T extends Option">
	import { Select } from 'bits-ui';
	import SelectParts from '../internal/SelectParts.svelte';

	import type { Option, SelectProps } from '../types.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		open = $bindable(false),
		items,
		label,
		placeholder = 'Select…',
		selected: renderSelected,
		empty = 'No results',
		triggerProps,
		contentProps,
		portalProps,
		virtual = false,
		option,
		...rest
	}: SelectProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	let options = $derived(items.map(({ label, value, disabled }) => ({ label, value, disabled })));
	let selected = $derived(items.find((item) => item.value === value));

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

<Select.Root {...rest} type="single" items={options} bind:value bind:open>
	<SelectParts
		bind:ref
		{open}
		{value}
		{items}
		{label}
		required={rest.required}
		{empty}
		{triggerProps}
		{contentProps}
		{portalProps}
		{virtual}
		{option}
		{choose}
		loop={rest.loop}
		center={rest.scrollAlignment === 'center'}
	>
		{#if selected && renderSelected}{@render renderSelected(selected)}{:else}{selected?.label ??
				placeholder}{/if}
	</SelectParts>
</Select.Root>
