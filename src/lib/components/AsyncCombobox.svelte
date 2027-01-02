<script lang="ts" generics="T extends Option">
	import { getAbortSignal } from 'svelte';
	import type { AsyncComboboxProps, Option } from '../types.js';
	import Combobox from './Combobox.svelte';

	let {
		ref = $bindable(null),
		open = $bindable(false),
		value = $bindable(''),
		load,
		allowDeselect = false,
		debounce = 250,
		minChars = 1,
		selectedItem,
		prompt = 'Type to search',
		loading = 'Loading…',
		loadError = 'Could not load results. Press Enter to retry.',
		empty = 'No results',
		resultsLabel = (n) => (n === 1 ? '1 result' : n + ' results'),
		onQueryChange,
		onLoadError,
		onItemChange,
		onValueChange,
		inputProps,
		contentProps,
		...rest
	}: AsyncComboboxProps<T> = $props();

	// Keep only the committed record. A partial page must never change the form value.
	let picked = $state.raw<T>();
	let selection = $derived(selectedItem?.value === value ? selectedItem : picked);
	// Read the closed state too. Reopening with the same search must start a fresh request.
	let term = $derived(open ? '' : undefined);
	let composing = $state(false);
	let attempt = $state(0);
	let request = $derived(
		term !== undefined &&
			!rest.disabled &&
			!inputProps?.disabled &&
			!composing &&
			term.length >= minChars
			? { term, load, debounce, attempt }
			: null
	);
	type Result = { state: 'idle' | 'loading' | 'error' } | { state: 'ready'; items: readonly T[] };
	// Invalidate prior rows immediately, including during the debounce interval.
	let result = $derived<Result>(request ? { state: 'loading' } : { state: 'idle' });
	let rows = $derived(result.state === 'ready' ? result.items : []);
	let message = $derived(
		result.state === 'idle'
			? prompt
			: result.state === 'loading'
				? loading
				: result.state === 'error'
					? loadError
					: empty
	);

	$effect(() => {
		const pending = request;
		if (!pending) return;
		const signal = getAbortSignal();
		const timer = setTimeout(async () => {
			try {
				const items = await pending.load(pending.term, signal);
				// Some caches and SDKs complete even after cancellation.
				if (!signal.aborted) result = { state: 'ready', items };
			} catch (error) {
				if (signal.aborted) return;
				result = { state: 'error' };
				onLoadError?.(error, pending.term);
			}
		}, pending.debounce);
		return () => clearTimeout(timer);
	});
</script>

<Combobox
	{...rest}
	bind:ref
	bind:open
	bind:value
	{allowDeselect}
	items={rows}
	resolveSelection={() => selection}
	onReselect={(item) => {
		picked = item;
		selection = item;
	}}
	filter={false}
	empty={message}
	{resultsLabel}
	onQueryChange={(text) => {
		term = text.trim();
		onQueryChange?.(text);
	}}
	onValueChange={(next) => {
		picked = rows.find((item) => item.value === next);
		onValueChange?.(next);
		onItemChange?.(picked);
	}}
	inputProps={{
		...inputProps,
		oncompositionstart(event) {
			inputProps?.oncompositionstart?.(event);
			composing = true;
		},
		oncompositionend(event) {
			inputProps?.oncompositionend?.(event);
			composing = false;
		},
		onkeydown(event) {
			inputProps?.onkeydown?.(event);
			if (
				event.defaultPrevented ||
				event.isComposing ||
				composing ||
				!open ||
				event.key !== 'Enter'
			)
				return;
			if (!rows.length) {
				event.preventDefault();
				if (result.state === 'error') attempt++;
			}
		}
	}}
	contentProps={{
		...contentProps,
		'aria-busy': result.state === 'loading' || undefined,
		'data-load-state': result.state
	}}
/>
