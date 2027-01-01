<script lang="ts">
	import { ButtonGroup, Button } from '#lib';
	let zoom = $state(100);
</script>

<ButtonGroup label="Zoom">
	<Button
		variant="outline"
		aria-label="Zoom out"
		disabled={zoom <= 10}
		onclick={() => (zoom -= 10)}
	>
		−
	</Button><Button
		variant="outline"
		aria-label={zoom + '% · Reset zoom'}
		onclick={() => (zoom = 100)}
	>
		{zoom}%
	</Button><Button variant="outline" aria-label="Zoom in" onclick={() => (zoom += 10)}>+</Button>
</ButtonGroup>
