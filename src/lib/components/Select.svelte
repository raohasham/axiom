<script lang="ts" generics="T extends Option">
	import { Select } from 'bits-ui';

	import type { Option, SelectProps } from '../types.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		open = $bindable(false),
		items,
		label,
		placeholder = 'Select…',
		triggerProps,
		contentProps,
		portalProps,
		option,
		...rest
	}: SelectProps<T> = $props();
	// Keep arbitrary application metadata out of the DOM and primitive state.
	let options = $derived(items.map(({ label, value, disabled }) => ({ label, value, disabled })));
	let selected = $derived(items.find((item) => item.value === value));
</script>

<Select.Root {...rest} type="single" items={options} bind:value bind:open>
	<Select.Trigger {...triggerProps} bind:ref aria-label={label} data-ax="select">
		{selected?.label ?? placeholder}<span data-ax="chevron"></span>
	</Select.Trigger>
	<Select.Portal {...portalProps}>
		<Select.Content sideOffset={5} {...contentProps} data-ax="options">
			<Select.Viewport>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label} disabled={item.disabled}>
						{#if option}{@render option(item, item.value === value)}{:else}{item.label}{/if}
					</Select.Item>
				{/each}
			</Select.Viewport>
		</Select.Content>
	</Select.Portal>
</Select.Root>
