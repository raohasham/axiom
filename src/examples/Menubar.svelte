<script lang="ts">
	import { Menubar, Stack } from '#lib';
	const menus = { File: ['New', 'Open'], Edit: ['Undo', 'Redo'], View: ['Zoom in', 'Zoom out'] };
	let choice = $state('');
</script>

<Stack align="center">
	<Menubar.Root>
		{#each Object.entries(menus) as [menu, items] (menu)}<Menubar.Menu>
				<Menubar.Trigger>{menu}</Menubar.Trigger><Menubar.Portal>
					<Menubar.Content>
						{#each items as item (item)}<Menubar.Item onSelect={() => (choice = item)}>
								{item}
							</Menubar.Item>{/each}
					</Menubar.Content>
				</Menubar.Portal>
			</Menubar.Menu>{/each}
	</Menubar.Root><output>{choice}</output>
</Stack>
