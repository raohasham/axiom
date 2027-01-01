<script lang="ts">
	import { Dialog, Button, Field, Input } from '#lib';
	let value = $state('Alex');
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}<Button {...props}>Edit profile</Button>{/snippet}
	</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay /><Dialog.Content>
			<Dialog.Title>Edit profile</Dialog.Title><Dialog.Description>
				Choose your public display name.
			</Dialog.Description>
			<Field label="Display name">
				{#snippet children(control)}<Input {...control} bind:value />{/snippet}
			</Field>
			<Dialog.Close>
				{#snippet child({ props })}<Button {...props}>Done</Button>{/snippet}
			</Dialog.Close>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
