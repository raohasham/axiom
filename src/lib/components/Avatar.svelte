<script lang="ts">
	import { Avatar } from 'bits-ui';
	import type { Size } from '../types.js';
	let {
		ref = $bindable(),
		name,
		src,
		size = 'md',
		fallback,
		imageProps,
		...rest
	}: Omit<Avatar.RootProps, 'children' | 'child'> & {
		name: string;
		src?: string;
		size?: Size;
		fallback?: string;
		imageProps?: Omit<Avatar.ImageProps, 'src' | 'alt'>;
	} = $props();
	let initials = $derived(
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((part) => Array.from(part)[0])
			.join('')
			.toUpperCase()
	);
</script>

<Avatar.Root
	{...rest}
	bind:ref={() => ref ?? null, (node) => (ref = node)}
	data-ax="avatar"
	data-size={size}
	role="img"
	aria-label={name}
>
	{#if src}<Avatar.Image {...imageProps} {src} alt="" />{/if}
	<Avatar.Fallback>{fallback ?? initials}</Avatar.Fallback>
</Avatar.Root>
