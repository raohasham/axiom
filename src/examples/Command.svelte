<script lang="ts">
	import { Command, Stack } from '#lib';
	let view = $state('Inbox');
</script>

<Stack>
	<Command.Root label="Change view">
		<Command.Input placeholder="Find a view…" /><Command.List>
			<Command.Viewport>
				<Command.Empty>
					No views found
				</Command.Empty>{#each ['Inbox', 'Notes', 'Archive'] as item (item)}<Command.Item
						value={item}
						onSelect={() => (view = item)}
					>
						{item}
					</Command.Item>{/each}
			</Command.Viewport>
		</Command.List>
	</Command.Root><output>View · {view}</output>
</Stack>
