<script lang="ts">
	import type { LeafProps, Size } from '../types.js';
	type TextType =
		| 'text'
		| 'email'
		| 'search'
		| 'password'
		| 'tel'
		| 'url'
		| 'date'
		| 'datetime-local'
		| 'month'
		| 'time'
		| 'week'
		| 'color';
	let {
		ref = $bindable(),
		value = $bindable(),
		type = 'text',
		size = 'md',
		...rest
	}: LeafProps<'input', { type?: TextType; value?: string; size?: Size }> = $props();
</script>

<input {...rest} {type} bind:this={ref} bind:value data-ax="input" data-size={size} />
