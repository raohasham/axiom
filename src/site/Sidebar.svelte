<script lang="ts">
	import { page } from '$app/state';
	import { alphabetical } from '../catalog.js';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import Download from '@lucide/svelte/icons/download';
	import Palette from '@lucide/svelte/icons/palette';
	import Accessibility from '@lucide/svelte/icons/person-wheelchair-mobility';
	import LayoutGrid from '@lucide/svelte/icons/layout-grid';
	const resources = [
		{ url: '/guides', label: 'Introduction', icon: BookOpen },
		{ url: '/guides/installation', label: 'Installation', icon: Download },
		{ url: '/guides/theming', label: 'Theming', icon: Palette },
		{ url: '/guides/accessibility', label: 'Accessibility', icon: Accessibility }
	];
	let { onNavigate }: { onNavigate?: () => void } = $props();
</script>

<nav aria-label="Library" class="library-nav">
	<h2>Get started</h2>
	{#each resources as entry (entry.url)}<a
			href={entry.url}
			onclick={onNavigate}
			aria-current={page.url.pathname === entry.url ? 'page' : undefined}
		>
			<entry.icon />{entry.label}
		</a>{/each}
	<h2>Components</h2>
	<a
		href="/components"
		onclick={onNavigate}
		aria-current={page.url.pathname === '/components' ? 'page' : undefined}
	>
		<LayoutGrid />All components
	</a>
	{#each alphabetical as entry (entry.slug)}
		<a
			href={'/components/' + entry.slug}
			onclick={onNavigate}
			aria-current={page.params.slug === entry.slug ? 'page' : undefined}
		>
			<entry.icon />{entry.title}
		</a>
	{/each}
</nav>
