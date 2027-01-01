<script lang="ts">
	import { Button, Stack } from '#lib';
	let saved = $state(false);
</script>

<Stack direction="row" gap=".65rem" align="center">
	<Button onclick={() => (saved = !saved)}>{saved ? 'Saved' : 'Save changes'}</Button>
	<Button variant="outline" onclick={() => (saved = false)}>Cancel</Button>
</Stack>
