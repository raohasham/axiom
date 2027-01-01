<script lang="ts">
	import { Alert } from '#lib';
	import CircleCheck from '@lucide/svelte/icons/circle-check';
</script>

<Alert heading="Changes saved" tone="success">
	{#snippet icon()}<CircleCheck size={19} />{/snippet}Your settings are up to date.
</Alert>
