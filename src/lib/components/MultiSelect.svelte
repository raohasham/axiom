<script lang="ts" generics="T extends Option">
	import { blocked, watchChoiceForm } from '../internal/choice-form.js';
	import { Select } from 'bits-ui';
	import type { MultiSelectProps, Option } from '../types.js';
	import SelectParts from '../internal/SelectParts.svelte';
	import VisuallyHidden from './VisuallyHidden.svelte';

	const description = $props.id();
	let {
		ref = $bindable(null),
		value = $bindable([]),
		open = $bindable(false),
		items,
		label,
		name,
		placeholder = 'Select…',
		summary = (values) => values.length + ' selected',
		removeLabel = (text) => 'Remove ' + text,
		triggerProps,
		contentProps,
		portalProps,
		empty,
		virtual,
		option,
		chip,
		onValueChange,
		...rest
	}: MultiSelectProps<T> = $props();

	let options = $derived(items.map(({ value, label, disabled }) => ({ value, label, disabled })));
	let byValue = $derived(new Map(items.map((item) => [item.value, item])));
	let selected = $derived(value.map((key) => ({ key, item: byValue.get(key) })));
	let descriptionIds = $derived(
		[triggerProps?.['aria-describedby'], description].filter(Boolean).join(' ')
	);

	function dismiss() {
		if (!open) return;
		open = false;
		rest.onOpenChange?.(false);
	}
	$effect(() => {
		if (open && ref) return watchChoiceForm(ref, dismiss);
	});

	// Both the Bits UI binding and the virtual renderer commit through this gate.
	function commit(next: string[]) {
		if (blocked(ref, rest.disabled)) return;
		value = next;
		onValueChange?.(next);
	}
	function toggle(key: string) {
		if (blocked(ref, rest.disabled) || byValue.get(key)?.disabled) return;
		commit(value.includes(key) ? value.filter((entry) => entry !== key) : [...value, key]);
		ref?.focus({ preventScroll: true });
	}
</script>

<div data-ax="multi-select">
	<Select.Root
		{...rest}
		name={value.length || rest.required ? name : undefined}
		type="multiple"
		items={options}
		bind:open
		bind:value={() => value, commit}
	>
		<SelectParts
			bind:ref
			{value}
			{open}
			{items}
			{label}
			required={rest.required}
			{option}
			{virtual}
			{empty}
			{contentProps}
			{portalProps}
			triggerProps={{ ...triggerProps, 'aria-describedby': descriptionIds }}
			choose={toggle}
			loop={rest.loop}
			center={rest.scrollAlignment === 'center'}
		>
			{value.length ? summary(value) : placeholder}
		</SelectParts>
	</Select.Root>
	<VisuallyHidden id={description} role="status">
		{value.length ? summary(value) : placeholder}
	</VisuallyHidden>
	{#if selected.length}
		<ul aria-label={label}>
			{#each selected as { key, item } (key)}
				<li data-ax="badge" data-tone="neutral">
					{#if item && chip}{@render chip(item)}{:else}{item?.label ?? key}{/if}
					<button
						type="button"
						aria-label={removeLabel(item?.label ?? key)}
						disabled={rest.disabled || item?.disabled}
						onclick={() => toggle(key)}
					>
						×
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
