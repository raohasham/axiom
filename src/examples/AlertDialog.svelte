<script lang="ts">
	import { AlertDialog, Button, Stack } from '#lib';
	let open = $state(false);
	let reset = $state(false);
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger>Reset preferences</AlertDialog.Trigger>
	<AlertDialog.Portal>
		<AlertDialog.Overlay /><AlertDialog.Content>
			<AlertDialog.Title>Reset preferences?</AlertDialog.Title><AlertDialog.Description>
				This restores the default preferences on this device.
			</AlertDialog.Description>
			<Stack direction="row" justify="flex-end">
				<AlertDialog.Cancel>
					{#snippet child({ props })}<Button {...props} variant="outline">Cancel</Button>{/snippet}
				</AlertDialog.Cancel>
				<AlertDialog.Action>
					{#snippet child({ props })}<Button
							{...props}
							variant="danger"
							onclick={() => {
								open = false;
								reset = true;
							}}
						>
							Reset
						</Button>{/snippet}
				</AlertDialog.Action>
			</Stack>
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
{#if reset}<span role="status">Preferences reset</span>{/if}
