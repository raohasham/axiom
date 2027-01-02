<script lang="ts">
	import { onFormReset } from '../internal/form-reset.js';
	import { untrack } from 'svelte';
	import VisuallyHidden from './VisuallyHidden.svelte';
	import type { ElementProps } from '../types.js';
	const issueId = $props.id();
	let {
		ref = $bindable(null),
		value = $bindable([]),
		name,
		required,
		label,
		disabled,
		limit = Infinity,
		onValueChange,
		onkeydown,
		oninput,
		minLengthMessage = (length) => 'Use at least ' + length + ' characters per tag.',
		requiredMessage = 'Add at least one tag with Enter or comma.',
		announce = (tag, action) => (action === 'add' ? tag + ' added' : tag + ' removed'),
		removeLabel = (tag) => 'Remove ' + tag,
		...rest
	}: ElementProps<
		'input',
		{
			label: string;
			value?: string[];
			name?: string;
			limit?: number;
			requiredMessage?: string;
			minLengthMessage?: (minimum: number) => string;
			announce?: (tag: string, action: 'add' | 'remove') => string;
			removeLabel?: (tag: string) => string;
			onValueChange?: (tags: string[]) => void;
			type?: never;
		}
	> = $props();
	let draft = $state('');
	let status = $state('');
	let attempted = $state(false);
	let lengthError = $derived(
		attempted && draft.trim().length < Number(rest.minlength)
			? minLengthMessage(Number(rest.minlength))
			: ''
	);
	const initial = untrack(() => [...value]);

	// Only committed tags are successful controls. A nonempty draft alone cannot satisfy required.
	$effect(() => {
		ref?.setCustomValidity(lengthError || (required && !value.length ? requiredMessage : ''));
	});
	function resetWithForm(node: HTMLInputElement) {
		return onFormReset(node, () => {
			attempted = false;
			draft = '';
			status = '';
			update([...initial]);
		});
	}
	function update(tags: string[]) {
		value = tags;
		onValueChange?.(tags);
	}
	function remove(tag: string) {
		update(value.filter((item) => item !== tag));
		status = announce(tag, 'remove');
		ref?.focus();
	}
	function add(input: HTMLInputElement) {
		const tag = draft.trim();
		if (!tag || value.length >= limit) return;
		// tooShort only considers user edits to the untrimmed native value.
		if (tag.length < input.minLength) {
			attempted = true;
			status = '';
			return;
		}
		// Validate the exact trimmed candidate with the browser's pattern syntax.
		// The live input may also have a required error until the first tag exists.
		if (input.hasAttribute('pattern')) {
			const candidate = input.ownerDocument.createElement('input');
			candidate.pattern = input.pattern;
			candidate.value = tag;
			if (candidate.validity.patternMismatch) {
				status = candidate.validationMessage;
				return;
			}
		}
		if (!value.includes(tag)) {
			update([...value, tag]);
			status = announce(tag, 'add');
		}
		draft = '';
	}
</script>

<div data-ax="tags">
	{#each value as tag (tag)}
		<span data-ax="badge" data-tone="neutral">
			{tag}<button
				type="button"
				disabled={disabled || rest.readonly}
				aria-label={removeLabel(tag)}
				onclick={() => remove(tag)}
			>
				×
			</button>
		</span>
		{#if name}<input type="hidden" {name} value={tag} {disabled} form={rest.form} />{/if}
	{/each}
	<input
		{...rest}
		{@attach resetWithForm}
		bind:this={ref}
		bind:value={draft}
		aria-label={label}
		aria-invalid={!!lengthError || rest['aria-invalid']}
		aria-describedby={lengthError
			? [rest['aria-describedby'], issueId].filter(Boolean).join(' ')
			: rest['aria-describedby']}
		oninput={(event) => {
			attempted = false;
			oninput?.(event);
		}}
		required={required && value.length === 0}
		{disabled}
		readonly={rest.readonly || value.length >= limit}
		onkeydown={(event) => {
			onkeydown?.(event);
			if (
				event.isComposing ||
				event.defaultPrevented ||
				rest.readonly ||
				event.currentTarget.matches(':disabled')
			)
				return;
			if (event.key === 'Enter' || event.key === ',') {
				event.preventDefault();
				add(event.currentTarget);
			} else if (event.key === 'Backspace' && !draft) {
				const last = value.at(-1);
				if (last !== undefined) remove(last);
			}
		}}
	/>
	{#if lengthError}
		<small id={issueId} data-part="error">{lengthError}</small>
	{/if}
	<VisuallyHidden role="status">{lengthError || status}</VisuallyHidden>
</div>
