<script lang="ts">
	import { Grid, Card } from '#lib';
</script>

<Grid min="6rem" gap=".5rem">
	{#each ['A', 'B', 'C', 'D'] as id (id)}<Card>{id}</Card>{/each}
</Grid>
