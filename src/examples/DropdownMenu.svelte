<script lang="ts">
	import { DropdownMenu, Stack } from '#lib';
	let last = $state('');
</script>

<Stack align="center">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>Actions ▾</DropdownMenu.Trigger>
		<DropdownMenu.Portal>
			<DropdownMenu.Content sideOffset={5}>
				{#each ['Rename', 'Duplicate', 'Archive'] as action (action)}<DropdownMenu.Item
						onSelect={() => (last = action)}
					>
						{action}
					</DropdownMenu.Item>{/each}
			</DropdownMenu.Content>
		</DropdownMenu.Portal>
	</DropdownMenu.Root>
	{#if last}<output>Selected · {last}</output>{/if}
</Stack>
