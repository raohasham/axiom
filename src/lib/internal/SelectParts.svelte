<script lang="ts" generics="T extends Option">
	import { activeDescendant } from './choice-form.js';
	import { Select } from 'bits-ui';
	import VisuallyHidden from '../components/VisuallyHidden.svelte';
	import type { Snippet } from 'svelte';
	import type { Option, SelectParts } from '../types.js';
	import VirtualOptions from './VirtualOptions.svelte';
	let {
		ref = $bindable(),
		open,
		value,
		items,
		label,
		required,
		empty = 'No results',
		triggerProps,
		form,
		contentProps,
		portalProps,
		virtual,
		option,
		choose,
		loop,
		center,
		children
	}: SelectParts<T> & {
		open: boolean;
		required?: boolean;
		value: string | string[];
		choose: (value: string) => void;
		loop?: boolean;
		center?: boolean;
		children: Snippet;
	} = $props();
	let windowed = $state<ReturnType<typeof VirtualOptions<T>>>();
</script>

<Select.Trigger
	{...triggerProps}
	form={form ?? triggerProps?.form}
	bind:ref={() => ref ?? null, (node) => (ref = node)}
	aria-label={label}
	aria-required={required || triggerProps?.['aria-required']}
	data-ax="select"
	onkeydown={(event) => {
		triggerProps?.onkeydown?.(event);
		if (virtual && open) windowed?.keydown(event);
	}}
>
	{#snippet child({ props })}
		{const trigger = $derived({
			...props,
			'aria-activedescendant': virtual
				? open
					? windowed?.activeId()
					: undefined
				: activeDescendant(props['aria-activedescendant'])
		})}
		{#if triggerProps?.child}
			{@render triggerProps.child({ props: trigger })}
		{:else}
			<button {...trigger}>
				{@render children()}<span data-ax="chevron"></span>
			</button>
		{/if}
	{/snippet}
</Select.Trigger>
<VisuallyHidden role="status">{open && !items.length ? empty : ''}</VisuallyHidden>
<Select.Portal {...portalProps}>
	<Select.Content aria-label={label} sideOffset={5} {...contentProps} data-ax="options">
		{#if virtual}
			<VirtualOptions
				bind:this={windowed}
				{items}
				{value}
				{virtual}
				{option}
				{choose}
				{empty}
				{loop}
				{center}
			/>
		{:else}<Select.Viewport>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label} disabled={item.disabled}>
						{#if option}{@render option(
								item,
								typeof value === 'string' ? item.value === value : value.includes(item.value)
							)}{:else}{item.label}{/if}
					</Select.Item>
				{:else}<div role="option" aria-disabled="true" aria-selected="false">{empty}</div>{/each}
			</Select.Viewport>{/if}
	</Select.Content>
</Select.Portal>
