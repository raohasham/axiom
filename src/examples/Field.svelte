<script lang="ts">
	import { Field, Input } from '#lib';
	let value = $state('');
</script>

<Field
	label="Username"
	hint="At least 3 characters"
	error={value && value.length < 3 ? 'Username is too short' : undefined}
>
	{#snippet children(control)}<Input
			{...control}
			bind:value
			autocomplete="username"
			placeholder="alex"
		/>{/snippet}
</Field>
