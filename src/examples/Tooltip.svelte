<script lang="ts">
	import { Tooltip, IconButton } from '#lib';
	import Keyboard from '@lucide/svelte/icons/keyboard';
</script>

<Tooltip.Provider delayDuration={200}>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}<IconButton
					{...props}
					variant="outline"
					label="Keyboard shortcuts"
				>
					<Keyboard size={18} />
				</IconButton>{/snippet}
		</Tooltip.Trigger><Tooltip.Portal>
			<Tooltip.Content sideOffset={6}>Press ⌘ K to search</Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
</Tooltip.Provider>
