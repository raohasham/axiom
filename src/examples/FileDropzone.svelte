<script lang="ts">
	import { Button, FileDropzone, Stack } from '#lib';
	import FileUp from '@lucide/svelte/icons/file-up';
	let files = $state<FileList>();
	let checked = $state(false);
</script>

<form
	style="width:min(100%,21rem)"
	enctype="multipart/form-data"
	method="post"
	onreset={() => (checked = false)}
	onsubmit={(event) => {
		event.preventDefault();
		checked = true;
	}}
>
	<Stack>
		<FileDropzone
			label="Attachments"
			name="attachments"
			bind:files
			hint="Up to 3 PDF or PNG files, 2 MiB each."
			accept=".pdf,.png"
			required
			multiple
			maxFiles={3}
			maxBytes={2 * 1024 * 1024}
			onchange={() => (checked = false)}
			formatProblem={(issue) =>
				issue.reason === 'count'
					? 'Choose up to 3 files.'
					: issue.reason === 'type'
						? issue.file.name + ' must be a PDF or PNG.'
						: issue.file.name + ' exceeds 2 MiB.'}
		>
			{#snippet prompt(dragging)}
				<Stack align="center" gap=".5rem">
					<FileUp aria-hidden="true" size={23} />
					{#if dragging}<strong>Drop to replace files</strong>{:else}<span>
							<strong>Choose files</strong> or drop them here
						</span>{/if}
				</Stack>
			{/snippet}
			{#snippet file(item)}
				{item.name} <small>{Math.ceil(item.size / 1024)} KiB</small>
			{/snippet}
		</FileDropzone>
		<Stack direction="row" gap=".5rem">
			<Button type="submit">Check files</Button>
			<Button type="reset" variant="outline">Reset</Button>
		</Stack>
		{#if checked}<small role="status">{files?.length} selected. No files uploaded.</small>{/if}
	</Stack>
</form>
