<script lang="ts">
	import { Toolbar, Stack } from '#lib';
	let size = $state(16);
</script>

<Stack align="center">
	<Toolbar.Root aria-label="Text size">
		<Toolbar.Button onclick={() => (size = Math.max(10, size - 1))}>
			Smaller
		</Toolbar.Button><Toolbar.Button onclick={() => (size = 16)}>
			Reset
		</Toolbar.Button><Toolbar.Button onclick={() => (size = Math.min(36, size + 1))}>
			Larger
		</Toolbar.Button>
	</Toolbar.Root><output style:font-size={size + 'px'}>{size}px</output>
</Stack>
