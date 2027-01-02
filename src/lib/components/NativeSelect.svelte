<script lang="ts">
	import { untrack } from 'svelte';
	import { onFormReset } from '../internal/form-reset.js';
	import type { ElementProps } from '../types.js';
	let {
		ref = $bindable(null),
		value = $bindable(),
		children,
		onchange,
		...rest
	}: ElementProps<'select', { value?: string; multiple?: false }> = $props();

	// Svelte's option binding preserves JS values (including numbers). Read and
	// write the DOM string instead, including when a snippet replaces its options.
	function sync(node: HTMLSelectElement) {
		function read() {
			value = node.value;
		}
		function write() {
			if (value !== undefined && (node.value !== value || node.selectedIndex === -1))
				node.value = value;
		}
		if (untrack(() => value) === undefined) read();
		$effect(write);
		const observer = new MutationObserver(write);
		observer.observe(node, {
			childList: true,
			subtree: true,
			characterData: true,
			attributes: true,
			attributeFilter: ['value']
		});
		const detach = onFormReset(node, read);
		return () => {
			observer.disconnect();
			detach();
		};
	}
</script>

<select
	{...rest}
	bind:this={ref}
	{@attach sync}
	onchange={(event) => {
		value = event.currentTarget.value;
		onchange?.(event);
	}}
	data-ax="native-select"
>
	{@render children?.()}
</select>
