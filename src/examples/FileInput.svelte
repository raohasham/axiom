<script lang="ts">
	import { FileInput, Field } from '#lib';
	let files = $state<FileList>();
</script>

<Field label="Profile photo" hint={files?.[0]?.name ?? 'PNG or JPEG'}>
	{#snippet children(control)}<FileInput
			{...control}
			accept="image/png,image/jpeg"
			name="photo"
			bind:files
		/>{/snippet}
</Field>
