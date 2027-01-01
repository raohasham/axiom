<script lang="ts">
	import { IconButton } from '#lib';
	import Bookmark from '@lucide/svelte/icons/bookmark';
	let saved = $state(false);
</script>

<IconButton
	label="Bookmark"
	aria-pressed={saved}
	variant="outline"
	onclick={() => (saved = !saved)}
>
	<Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
</IconButton>
