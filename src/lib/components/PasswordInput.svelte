<script lang="ts">
	import Input from './Input.svelte';
	import type { ComponentProps } from 'svelte';
	let {
		ref = $bindable(null),
		value = $bindable(),
		visible = $bindable(false),
		showLabel = 'Show password',
		hideLabel = 'Hide password',
		...rest
	}: Omit<ComponentProps<typeof Input>, 'type'> & {
		visible?: boolean;
		showLabel?: string;
		hideLabel?: string;
	} = $props();
</script>

<div data-ax="password">
	<Input {...rest} bind:ref bind:value type={visible ? 'text' : 'password'} />
	<button type="button" disabled={rest.disabled} onclick={() => (visible = !visible)}>
		{visible ? hideLabel : showLabel}
	</button>
</div>
