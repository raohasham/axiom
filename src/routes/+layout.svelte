<script lang="ts">
	import '@fontsource-variable/geist';
	import '@fontsource-variable/geist-mono';
	import '#lib/styles.css';
	import '../site/site.css';
	import { Dialog, Command, Drawer } from '#lib';
	import Search from '@lucide/svelte/icons/search';
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { onMount } from 'svelte';
	import type { LayoutProps } from './$types';
	import Sidebar from '../site/Sidebar.svelte';
	import { alphabetical } from '../catalog.js';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	let { children }: LayoutProps = $props();
	let home = $derived(page.url.pathname === '/');
	let shortcut = $state('Ctrl K');
	let hydrated = $state(false);
	let search = $state(false),
		nav = $state(false),
		dark = $state(false);
	onMount(() => {
		hydrated = true;
		shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ K' : 'Ctrl K';
		dark = document.documentElement.dataset.theme === 'dark';
	});
	function switchTheme() {
		dark = !dark;
		const theme = dark ? 'dark' : 'light';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('ax-theme', theme);
		} catch {
			/* Storage may be disabled. */
		}
	}
	function keydown(e: KeyboardEvent) {
		if (
			!(e.metaKey || e.ctrlKey) ||
			e.key.toLowerCase() !== 'k' ||
			e.defaultPrevented ||
			e.repeat ||
			e.isComposing ||
			nav ||
			(!search && document.querySelector('[role="dialog"],[role="alertdialog"]'))
		)
			return;
		e.preventDefault();
		search = !search;
	}
</script>

<svelte:window onkeydown={keydown} />
<a class="skip" href="#main">Skip to content</a>
<header class={['topbar', { home }]}>
	<div class="bar-inner">
		<button class="square mobile" aria-label="Open navigation" onclick={() => (nav = true)}>
			<Menu size={21} />
		</button>
		<a class="brand" href="/"><img src="/axiom.svg" width="34" height="32" alt="" />Axiom UI</a>
		{#if home}
			<nav class="primary" aria-label="Main navigation">
				<a href="/components">Components</a>
				<a href="/guides">Guides</a>
				<a href="/guides/theming">Theming</a>
				<a href="/guides/accessibility">Accessibility</a>
			</nav>
		{:else}<span class="version">v0.1.0</span>{/if}
		<div class="bar-actions">
			<button
				class="quick"
				aria-label="Quick search"
				aria-keyshortcuts="Control+k Meta+k"
				onclick={() => (search = true)}
			>
				<Search size={16} /><span>Quick search</span><kbd
					aria-hidden="true"
					data-shortcut={shortcut}
				></kbd>
			</button>
			<div class="divider"></div>
			<a
				aria-label="GitHub repository"
				class="square"
				href="https://github.com/raohasham/axiom"
				rel="noreferrer"
				target="_blank"
			>
				<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					<path
						d="M12 .5a12 12 0 0 0-3.8 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .1-.78.41-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.11-3.18 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 6.3c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
					/>
				</svg>
			</a>
			<button class="square" aria-label={dark ? 'Light theme' : 'Dark theme'} onclick={switchTheme}>
				{#if dark}<Moon size={20} />{:else}<Sun size={20} />{/if}
			</button>
			{#if !home}<a class="start" href="/guides/installation">
					Get started <ArrowUpRight size={15} />
				</a>{/if}
		</div>
	</div>
</header>
<div class={{ shell: !home }}>
	{#if !home}<aside><Sidebar /></aside>{/if}
	<main id="main" data-hydrated={hydrated || undefined} tabindex="-1" class={{ landing: home }}>
		{@render children()}
	</main>
</div>
<Drawer title="Axiom UI" bind:open={nav} side="start" size="19rem">
	<Sidebar onNavigate={() => (nav = false)} />
</Drawer>
<Dialog.Root bind:open={search}>
	<Dialog.Portal>
		<Dialog.Overlay /><Dialog.Content class="finder">
			<Dialog.Title class="sr-only">Find a component</Dialog.Title><Dialog.Description
				class="sr-only"
			>
				Use the arrow keys to choose a component.
			</Dialog.Description>
			<Command.Root label="Find a component" loop>
				<div class="searchbox">
					<Search size={19} /><Command.Input placeholder="Search the library…" /><Dialog.Close
						aria-label="Close search"
					>
						<X size={17} />
					</Dialog.Close>
				</div>
				<Command.List tabindex={0} aria-label="Component results">
					<Command.Viewport>
						<Command.Empty>No components found</Command.Empty>
						{#each alphabetical as entry (entry.slug)}
							<Command.Item
								value={entry.title}
								keywords={[entry.category, entry.name]}
								onSelect={() => {
									search = false;
									void goto('/components/' + entry.slug);
								}}
							>
								<entry.icon size={17} />{entry.title}<small>{entry.category}</small>
							</Command.Item>
						{/each}
					</Command.Viewport>
				</Command.List>
			</Command.Root>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
