<script lang="ts">
	import { ToggleGroup } from '#lib';
	import AlignLeft from '@lucide/svelte/icons/text-align-start';
	import AlignCenter from '@lucide/svelte/icons/text-align-center';
	import AlignRight from '@lucide/svelte/icons/text-align-end';
</script>

<ToggleGroup.Root type="single" value="left" aria-label="Alignment">
	<ToggleGroup.Item value="left" aria-label="Align left">
		<AlignLeft size={17} />
	</ToggleGroup.Item><ToggleGroup.Item value="center" aria-label="Center">
		<AlignCenter size={17} />
	</ToggleGroup.Item><ToggleGroup.Item value="right" aria-label="Align right">
		<AlignRight size={17} />
	</ToggleGroup.Item>
</ToggleGroup.Root>
