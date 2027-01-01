<script lang="ts">
	import { Switch, Stack } from '#lib';
	let email = $state(true);
	let push = $state(false);
</script>

<Stack gap=".85rem" style="width:12rem">
	<label><Switch bind:checked={email} name="email" /> Email alerts</label>
	<label><Switch bind:checked={push} name="push" /> Push notifications</label>
</Stack>

<style>
	label {
		display: flex;
		flex-direction: row-reverse;
		justify-content: space-between;
		gap: 1rem;
		align-items: center;
		font-weight: 500;
	}
</style>
