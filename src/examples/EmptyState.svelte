<script lang="ts">
	import { EmptyState, Button } from '#lib';
	import Inbox from '@lucide/svelte/icons/inbox';
	let empty = $state(true);
</script>

{#if empty}<EmptyState heading="No matching projects" description="Try removing your filters.">
		{#snippet icon()}<Inbox />{/snippet}<Button variant="outline" onclick={() => (empty = false)}>
			Clear filters
		</Button>
	</EmptyState>{:else}<Button onclick={() => (empty = true)}>Filter projects</Button>{/if}
