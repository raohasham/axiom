<script lang="ts">
	import { NumberInput, Field } from '#lib';
	let value = $state<number | undefined>(5);
</script>

<Field label="Team size">
	{#snippet children(control)}<NumberInput
			{...control}
			bind:value
			min={1}
			max={100}
			step={1}
		/>{/snippet}
</Field>
