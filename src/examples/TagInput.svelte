<script lang="ts">
	import { TagInput } from '#lib';
	let value = $state(['UI', 'Svelte']);
</script>

<form onsubmit={(event) => event.preventDefault()}>
	<TagInput label="Topics" name="topics" bind:value placeholder="Add tag…" limit={6} />
</form>
