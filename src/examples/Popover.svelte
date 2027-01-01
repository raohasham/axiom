<script lang="ts">
	import { Popover, Field, Input } from '#lib';
</script>

<Popover.Root>
	<Popover.Trigger>Set nickname</Popover.Trigger><Popover.Portal>
		<Popover.Content sideOffset={6} aria-label="Nickname">
			<Field label="Nickname">
				{#snippet children(control)}<Input {...control} placeholder="Alex" />{/snippet}
			</Field>
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
