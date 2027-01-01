<script lang="ts">
	import type { ButtonProps } from '../types.js';
	import Button from './Button.svelte';
	let {
		ref = $bindable(null),
		label,
		variant = 'ghost',
		...rest
	}: ButtonProps & { label: string } = $props();
</script>

<Button {...rest} bind:ref {variant} aria-label={label} data-icon-only />
