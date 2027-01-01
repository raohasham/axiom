<script lang="ts">
	import { Checkbox, Stack } from '#lib';
</script>

<Stack>
	<label><Checkbox name="days" value="weekdays" checked /> Weekdays</label><label>
		<Checkbox name="days" value="weekends" /> Weekends
	</label>
</Stack>

<style>
	label {
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}
</style>
