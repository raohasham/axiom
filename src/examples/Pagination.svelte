<script lang="ts">
	import { Pagination } from '#lib';
	let page = $state(2);
</script>

<Pagination.Root count={40} perPage={10} bind:page>
	{#snippet children({ pages })}<Pagination.PrevButton aria-label="Previous page">
			‹
		</Pagination.PrevButton>{#each pages as entry (entry.key)}{#if entry.type === 'page'}<Pagination.Page
					page={entry}
				>
					{entry.value}
				</Pagination.Page>{:else}…{/if}{/each}<Pagination.NextButton aria-label="Next page">
			›
		</Pagination.NextButton>{/snippet}
</Pagination.Root>
