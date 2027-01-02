<script lang="ts" generics="T extends Option">
	import ExternalChoice from '../internal/ExternalChoice.svelte';
	import { blocked, watchChoiceForm } from '../internal/choice-form.js';
	import { Select } from 'bits-ui';
	import type { MultiSelectProps, Option } from '../types.js';
	import SelectParts from '../internal/SelectParts.svelte';
	import VisuallyHidden from './VisuallyHidden.svelte';

	const description = $props.id();
	let {
		ref: forwardedRef = $bindable(),
		value: boundValue = $bindable(),
		open = $bindable(false),
		items,
		label,
		form,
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

	// Keep the mounted anchor independent of optional props. On older Svelte
	// versions a parent spread update can reset an unbound ref to undefined.
	let ref = $state.raw<HTMLButtonElement | null>(null);
	function attachControl(node: HTMLButtonElement | null) {
		ref = node;
		forwardedRef = node;
	}
	let value = $derived(boundValue ?? []);
	let disabled = $derived(!!(rest.disabled || triggerProps?.disabled));
	let owner = $derived(form ?? triggerProps?.form ?? undefined);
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
		if (blocked(ref, disabled)) return;
		boundValue = next;
		onValueChange?.(next);
	}
	function toggle(key: string) {
		if (blocked(ref, disabled) || byValue.get(key)?.disabled) return;
		commit(value.includes(key) ? value.filter((entry) => entry !== key) : [...value, key]);
		ref?.focus({ preventScroll: true });
	}
</script>

<div data-ax="multi-select">
	<Select.Root
		{...rest}
		{disabled}
		name={owner === undefined && (value.length || rest.required) ? name : undefined}
		type="multiple"
		items={options}
		bind:open
		bind:value={() => value, commit}
	>
		<SelectParts
			bind:ref={() => ref, attachControl}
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
			form={owner}
			triggerProps={{ ...triggerProps, 'aria-describedby': descriptionIds }}
			choose={toggle}
			loop={rest.loop}
			center={rest.scrollAlignment === 'center'}
		>
			{value.length ? summary(value) : placeholder}
		</SelectParts>
	</Select.Root>
	{#if owner !== undefined}
		<ExternalChoice
			form={owner}
			{name}
			{value}
			required={rest.required}
			{disabled}
			control={ref}
			autocomplete={rest.autocomplete}
		/>
	{/if}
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
						form={owner}
						aria-label={removeLabel(item?.label ?? key)}
						disabled={disabled || item?.disabled}
						onclick={() => toggle(key)}
					>
						×
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
