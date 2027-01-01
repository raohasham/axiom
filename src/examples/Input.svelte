<script lang="ts">
	import { Input } from '#lib';
	import Mail from '@lucide/svelte/icons/mail';
	let value = $state('');
</script>

<div>
	<Mail size={16} /><Input
		aria-label="Email address"
		type="email"
		bind:value
		placeholder="you@example.com"
		autocomplete="email"
		style="padding-inline-start:2.25rem"
	/>
</div>

<style>
	div {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		max-width: 17rem;
	}
	div :global(svg) {
		position: absolute;
		inset-inline-start: 0.75rem;
		color: var(--ax-muted);
	}
</style>
