<script lang="ts">
	import { ContextMenu } from '#lib';
	let result = $state('Right-click here');
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		tabindex={0}
		style="padding:1.6rem;border:1px dashed var(--ax-muted);border-radius:var(--ax-radius)"
	>
		{result}
	</ContextMenu.Trigger><ContextMenu.Portal>
		<ContextMenu.Content>
			<ContextMenu.Item onSelect={() => (result = 'Pinned')}>Pin</ContextMenu.Item><ContextMenu.Item
				onSelect={() => (result = 'Unpinned')}
			>
				Unpin
			</ContextMenu.Item>
		</ContextMenu.Content>
	</ContextMenu.Portal>
</ContextMenu.Root>
