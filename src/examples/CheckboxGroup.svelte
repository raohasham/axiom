<script lang="ts">
	import { Button, CheckboxGroup, Stack } from '#lib';

	const channels = [
		{ label: 'Email', value: 'email', detail: 'Daily digest' },
		{ label: 'In-app', value: 'app', detail: 'Instant' },
		{ label: 'SMS', value: 'sms', detail: 'Unavailable', disabled: true }
	] as const;
	let value = $state(['email']);
	let saved = $state('');
</script>

<form
	style="width:min(100%,19rem)"
	onreset={() => (saved = '')}
	onsubmit={(event) => {
		event.preventDefault();
		const selected = new FormData(event.currentTarget).getAll('channel');
		saved =
			'Selected ' +
			channels
				.filter((item) => selected.includes(item.value))
				.map((item) => item.label)
				.join(' and ');
	}}
>
	<Stack>
		<CheckboxGroup
			items={channels}
			legend="Delivery channels"
			hint="Choose how to receive project updates."
			name="channel"
			bind:value
			onValueChange={() => (saved = '')}
			required
		>
			{#snippet option(channel)}
				<span>{channel.label}</span>
				<small style="margin-inline-start:auto">{channel.detail}</small>
			{/snippet}
		</CheckboxGroup>
		<Stack direction="row" gap=".5rem">
			<Button type="submit" size="sm">Apply</Button>
			<Button type="reset" size="sm" variant="outline">Reset</Button>
		</Stack>
		{#if saved}<span role="status">{saved}</span>{/if}
	</Stack>
</form>
