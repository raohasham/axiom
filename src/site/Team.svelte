<script lang="ts">
	import { Card, Select, Avatar, Dialog, Button, Input, Field } from '#lib';
	import Plus from '@lucide/svelte/icons/plus';
	import X from '@lucide/svelte/icons/x';
	const roles = [
		{ value: 'admin', label: 'Admin' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'viewer', label: 'Viewer' }
	];
	let members = $state([
		{
			name: 'Sofia Davis',
			role: 'admin',
			email: 'sofia@example.com',
			src: '/people/1494790108377-be9c29b29330.jpg'
		},
		{
			name: 'James Wilson',
			role: 'editor',
			email: 'james@example.com',
			src: '/people/1500648767791-00dcc994a43e.jpg'
		},
		{
			name: 'Maya Chen',
			role: 'viewer',
			email: 'maya@example.com',
			src: '/people/1531123897727-8f129e1688ce.jpg'
		}
	]);
	let open = $state(false),
		email = $state(''),
		added = $state('');
	let duplicate = $derived(
		members.some((m) => m.email.toLowerCase() === email.trim().toLowerCase())
	);
	function submit(event: SubmitEvent) {
		event.preventDefault();
		if (duplicate) return;
		const name = email.split('@')[0];
		members.push({ name, email, role: 'viewer', src: '' });
		added = email + ' added to the demo team';
		open = false;
		email = '';
	}
</script>

<Card class="team">
	<div class="row">
		<h2>Team members</h2>
		<Dialog.Root bind:open>
			<Dialog.Trigger class="invite"><Plus size={15} />Add</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay />
				<Dialog.Content>
					<div class="title">
						<Dialog.Title>Add team member</Dialog.Title><Dialog.Close aria-label="Close">
							<X size={17} />
						</Dialog.Close>
					</div>
					<Dialog.Description>
						Try a sample email address. This demo keeps changes on this page and sends no
						invitations.
					</Dialog.Description>
					<form onsubmit={submit}>
						<Field
							label="Email address"
							error={duplicate ? 'This member is already on the team.' : undefined}
						>
							{#snippet children(props)}<Input
									{...props}
									type="email"
									required
									bind:value={email}
									placeholder="alex@example.com"
								/>{/snippet}
						</Field>
						<Button type="submit" disabled={duplicate} fullWidth>Add member</Button>
					</form>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	</div>
	<div class="sr-only" role="status">{added}</div>
	<ul>
		{#each members as member (member.email)}
			<li>
				<Avatar name={member.name} src={member.src} aria-hidden="true" />
				<div class="person"><strong>{member.name}</strong><span>{member.email}</span></div>
				<Select items={roles} label={'Role for ' + member.name} bind:value={member.role} />
			</li>
		{/each}
	</ul>
</Card>

<style>
	ul {
		padding: 0;
		margin: 11px 0 -7px;
		list-style: none;
	}
	li,
	.title {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	li {
		min-height: 73px;
	}
	li + li {
		border-top: 1px solid var(--stroke);
	}
	.title {
		justify-content: space-between;
	}
	form {
		display: grid;
		gap: 20px;
	}
	.person {
		display: grid;
		min-width: 0;
		flex: 1;
		gap: 2px;
	}
	.person > * {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
	strong {
		font-weight: 560;
		letter-spacing: -0.02em;
	}
	span {
		color: var(--muted);
		font-size: 12.5px;
	}
	li :global([data-ax='avatar']) {
		flex: none;
	}
	@media (max-width: 380px) {
		li {
			gap: 7px;
		}
	}
</style>
