<script lang="ts">
	import { VirtualList } from '#lib';
	const items = Array.from({ length: 10_000 }, (_, i) => ({
		id: i + 1,
		name: 'Customer ' + (i + 1)
	}));
</script>

<VirtualList {items} itemKey={(item) => item.id} rowHeight={36} height={180} label="Customers">
	{#snippet children(item)}<div style="line-height:36px">{item.name}</div>{/snippet}
</VirtualList>
