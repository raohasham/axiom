<script lang="ts">
	import { AvatarGroup } from '#lib';
	const people = [
		{ id: 'd', name: 'Drew Jones', src: '/people/1500648767791-00dcc994a43e.jpg' },
		{ id: 'a', name: 'April Cole', src: '/people/1494790108377-be9c29b29330.jpg' },
		{ id: 's', name: 'Simone Blake', src: '/people/1531123897727-8f129e1688ce.jpg' },
		{ id: 'r', name: 'Ryan Ali', src: '/people/1506794778202-cad84cf45f1d.jpg' },
		{ id: 'n', name: 'Nora Cho' },
		{ id: 't', name: 'Taylor Bell' },
		{ id: 'l', name: 'Leo Tan' }
	];
</script>

<AvatarGroup {people} size="lg" label="Project members" />
