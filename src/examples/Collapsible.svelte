<script lang="ts">
	import { Collapsible } from '#lib';
	let open = $state(false);
</script>

<Collapsible.Root bind:open>
	<Collapsible.Trigger>{open ? 'Hide' : 'Show'} details</Collapsible.Trigger><Collapsible.Content>
		Last synced 2 minutes ago
	</Collapsible.Content>
</Collapsible.Root>
