<script lang="ts">
	import { Avatar, AvatarGroup, TagInput } from '#lib';
	import { onMount } from 'svelte';
	const people = [
		{ id: 'one', name: 'Sam Bell', department: 'private-team', hidden: true },
		{ id: 'two', name: 'Jo', email: 'jo@example.invalid' }
	];
	let changes = $state(0);
	let ready = $state(false);
	onMount(() => {
		ready = true;
	});
</script>

<div data-ready={ready}>
	<AvatarGroup {people} label="Team" />
	<Avatar name="Explicit" data-explicit="kept" />
	<form id="codes">
		<TagInput
			name="codes"
			label="Codes"
			required
			pattern="[A-Z]+"
			onValueChange={() => changes++}
		/>
		<span data-count>{changes}</span>
	</form>
</div>
