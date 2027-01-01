<script lang="ts">
	import type { ButtonProps } from '../types.js';
	let {
		ref = $bindable(null),
		variant = 'primary',
		size = 'md',
		loading = false,
		fullWidth = false,
		type = 'button',
		disabled,
		children,
		...rest
	}: ButtonProps = $props();
</script>

<button
	{...rest}
	bind:this={ref}
	{type}
	disabled={disabled || loading}
	aria-busy={loading || rest['aria-busy']}
	data-ax="button"
	data-variant={variant}
	data-size={size}
	data-full={fullWidth || undefined}
>
	{#if loading}<span data-ax="spinner" aria-hidden="true"></span>{/if}
	{@render children?.()}
</button>
