<script lang="ts">
	import { TagInput, Field } from '#lib';
	let value = $state(['UI', 'Svelte']);
</script>

<form onsubmit={(event) => event.preventDefault()}>
	<Field label="Topics" hint="Press Enter or comma to add a tag. Add up to six.">
		{#snippet children(props)}
			<TagInput
				{...props}
				required
				label="Topics"
				name="topics"
				bind:value
				placeholder="Add tag…"
				limit={6}
			/>
		{/snippet}
	</Field>
</form>
