<script lang="ts">
	import { ScrollArea } from '#lib';
	const chapters = [
		'Introduction',
		'Installation',
		'Themes',
		'Composition',
		'Validation',
		'Performance',
		'Accessibility'
	];
</script>

<ScrollArea.Root type="always" style="height:8rem">
	<ScrollArea.Viewport tabindex={0} role="region" aria-label="Chapters">
		{#each chapters as chapter (chapter)}<div style="padding:.42rem">{chapter}</div>{/each}
	</ScrollArea.Viewport><ScrollArea.Scrollbar orientation="vertical">
		<ScrollArea.Thumb />
	</ScrollArea.Scrollbar>
</ScrollArea.Root>
