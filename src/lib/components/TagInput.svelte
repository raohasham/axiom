<script lang="ts">
	import { untrack } from 'svelte';
	import VisuallyHidden from './VisuallyHidden.svelte';
	import type { ElementProps } from '../types.js';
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
			announce?: (tag: string, action: 'add' | 'remove') => string;
			removeLabel?: (tag: string) => string;
			onValueChange?: (tags: string[]) => void;
			type?: never;
		}
	> = $props();
	let draft = $state('');
	let status = $state('');
	const initial = untrack(() => [...value]);

	// Only committed tags are successful controls. A nonempty draft alone cannot satisfy required.
	$effect(() => {
		ref?.setCustomValidity(required && !value.length ? requiredMessage : '');
	});
	function resetWithForm(node: HTMLInputElement) {
		// The form attribute can change independently of the input.
		const root = node.getRootNode();
		function reset(event: Event) {
			if (event.target !== node.form) return;
			queueMicrotask(() => {
				if (event.defaultPrevented || !node.isConnected || node.form !== event.target) return;
				draft = '';
				status = '';
				update([...initial]);
			});
		}
		root.addEventListener('reset', reset, true);
		return () => root.removeEventListener('reset', reset, true);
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
			} else if (event.key === 'Backspace' && !draft && value.length)
				remove(value[value.length - 1]);
		}}
	/>
	<VisuallyHidden role="status">{status}</VisuallyHidden>
</div>
