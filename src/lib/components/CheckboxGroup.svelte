<script lang="ts" generics="T extends Option">
	import { untrack } from 'svelte';
	import { onFormReset } from '../internal/form-reset.js';
	import type { CheckboxGroupProps, Option } from '../types.js';

	const id = $props.id();
	let {
		ref = $bindable(null),
		items,
		legend,
		value = $bindable([]),
		name,
		form,
		disabled,
		required = false,
		requiredLabel = 'Required',
		requiredMessage = 'Select at least one option.',
		hint,
		error,
		orientation = 'vertical',
		option,
		onValueChange,
		...rest
	}: CheckboxGroupProps<T> = $props();

	const initial = untrack(() => [...value]);
	const defaults = new Set(initial);
	let selected = $derived(new Set(value));
	let first = $derived(items.findIndex((item) => !item.disabled));
	let inactive = $derived(disabled || first < 0);
	let validationTarget: HTMLInputElement | undefined;
	function isMissing(keys: ReadonlySet<string>) {
		return required && !inactive && !items.some((item) => !item.disabled && keys.has(item.value));
	}
	let missing = $derived(isMissing(selected));
	let attempted = $state(false);
	let message = $derived(error || (attempted && missing ? requiredMessage : ''));
	let description = $derived(
		[rest['aria-describedby'], hint && id + '-hint', message && id + '-error']
			.filter(Boolean)
			.join(' ') || undefined
	);

	function update(next: string[]) {
		// Both a binding setter and a bubbling change handler can submit synchronously.
		validationTarget?.setCustomValidity(isMissing(new Set(next)) ? requiredMessage : '');
		value = next;
		onValueChange?.(next);
	}
	function restore(node: HTMLFieldSetElement) {
		return onFormReset(node, () => {
			attempted = false;
			update([...initial]);
		});
	}
	// A native required attribute on each checkbox would require every choice.
	function validate(input: HTMLInputElement) {
		validationTarget = input;
		input.setCustomValidity(missing ? requiredMessage : '');
		return () => {
			if (validationTarget === input) validationTarget = undefined;
			input.setCustomValidity('');
		};
	}
</script>

<fieldset
	{...rest}
	bind:this={ref}
	{@attach restore}
	{form}
	disabled={inactive}
	aria-describedby={description}
	data-invalid={message ? true : undefined}
	data-ax="checkbox-group"
	data-orientation={orientation}
>
	<legend>
		{legend}{#if required && !inactive}
			<small>{requiredLabel}</small>{/if}
	</legend>
	{#if hint}<small id={id + '-hint'}>{hint}</small>{/if}
	<div data-part="options">
		{#each items as item, i (item.value)}
			{const checked = $derived(selected.has(item.value))}
			<label data-part="option">
				<input
					type="checkbox"
					data-ax="checkbox"
					{form}
					{name}
					value={item.value}
					disabled={item.disabled}
					defaultChecked={defaults.has(item.value)}
					{checked}
					{@attach i === first ? validate : undefined}
					aria-invalid={message ? true : undefined}
					aria-describedby={message ? id + '-error' : undefined}
					oninvalid={() => (attempted = true)}
					onchange={(event) => {
						if (event.currentTarget.matches(':disabled')) return;
						update(
							event.currentTarget.checked
								? [...value, item.value]
								: value.filter((key) => key !== item.value)
						);
					}}
				/>
				{#if option}{@render option(item, checked)}{:else}{item.label}{/if}
			</label>
		{/each}
	</div>
	{#if message}<small role="alert" id={id + '-error'}>{message}</small>{/if}
</fieldset>
