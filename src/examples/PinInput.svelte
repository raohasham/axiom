<script lang="ts">
	import { PinInput } from '#lib';
</script>

<PinInput.Root
	maxlength={4}
	inputmode="numeric"
	pattern="[0-9]*"
	aria-label="Verification code"
	autocomplete="one-time-code"
>
	{#snippet children({ cells })}{#each cells as cell, i (i)}<PinInput.Cell {cell}>
				{cell.char}
			</PinInput.Cell>{/each}{/snippet}
</PinInput.Root>
