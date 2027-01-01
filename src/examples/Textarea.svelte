<script lang="ts">
	import { Textarea, Field } from '#lib';
	let value = $state('');
</script>

<Field label="Description" hint={value.length + ' / 200'}>
	{#snippet children(control)}<Textarea
			{...control}
			rows={2}
			maxlength={200}
			bind:value
			placeholder="Add a description…"
		/>{/snippet}
</Field>
