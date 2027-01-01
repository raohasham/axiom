<script lang="ts">
	import { Card, Badge } from '#lib';
</script>

<Card>
	{#snippet header()}Design system{/snippet}Shared library for your team.{#snippet footer()}<Badge
			tone="success"
			dot
		>
			Published
		</Badge>{/snippet}
</Card>
