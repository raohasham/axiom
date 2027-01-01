<script lang="ts">
	import { NavigationMenu } from '#lib';
	const links = [
		{ title: 'Library', href: '/' },
		{ title: 'Guide', href: '/guides' },
		{ title: 'Themes', href: '/guides/theming' }
	];
</script>

<NavigationMenu.Root aria-label="Resources">
	<NavigationMenu.List>
		{#each links as link (link.href)}<NavigationMenu.Item>
				<NavigationMenu.Link href={link.href}>{link.title}</NavigationMenu.Link>
			</NavigationMenu.Item>{/each}
	</NavigationMenu.List>
</NavigationMenu.Root>
