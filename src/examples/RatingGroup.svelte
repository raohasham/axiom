<script lang="ts">
	import { RatingGroup } from '#lib';
</script>

<RatingGroup.Root aria-label="Experience" value={4}>
	{#snippet children({ items })}{#each items as item (item.index)}<RatingGroup.Item
				index={item.index}
			>
				★
			</RatingGroup.Item>{/each}{/snippet}
</RatingGroup.Root>
