<script lang="ts">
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
		removeLabel = (tag) => 'Remove ' + tag,
		...rest
	}: ElementProps<
		'input',
		{
			label: string;
			value?: string[];
			name?: string;
			limit?: number;
			removeLabel?: (tag: string) => string;
			onValueChange?: (tags: string[]) => void;
			type?: never;
		}
	> = $props();
	let draft = $state('');
	function update(tags: string[]) {
		value = tags;
		onValueChange?.(tags);
	}
	function remove(tag: string) {
		update(value.filter((item) => item !== tag));
		ref?.focus();
	}
	function add() {
		const tag = draft.trim();
		if (!tag || value.length >= limit) return;
		if (!value.includes(tag)) update([...value, tag]);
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
		bind:this={ref}
		bind:value={draft}
		aria-label={label}
		required={required && value.length === 0}
		{disabled}
		readonly={rest.readonly || value.length >= limit}
		onkeydown={(event) => {
			onkeydown?.(event);
			if (event.isComposing || event.defaultPrevented || rest.readonly) return;
			if (event.key === 'Enter' || event.key === ',') {
				event.preventDefault();
				add();
			} else if (event.key === 'Backspace' && !draft && value.length)
				remove(value[value.length - 1]);
		}}
	/>
</div>
