<script lang="ts">
	import { AspectRatio } from '#lib';
</script>

<AspectRatio.Root ratio={16 / 9}><div>16 ∶ 9</div></AspectRatio.Root>

<style>
	div {
		display: grid;
		place-items: center;
		height: 100%;
		border-radius: var(--ax-radius);
		background: var(--ax-soft);
		color: var(--ax-info);
		border: 1px dashed currentColor;
	}
</style>
