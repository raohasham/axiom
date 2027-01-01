<script lang="ts">
	import type { Entry } from '../catalog.js';
	import type { Component } from 'svelte';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
	import { Skeleton } from '#lib';
	import Button from '../examples/Button.svelte';
	import Switch from '../examples/Switch.svelte';
	import AvatarGroup from '../examples/AvatarGroup.svelte';
	import Input from '../examples/Input.svelte';
	import Badge from '../examples/Badge.svelte';
	import Slider from '../examples/Slider.svelte';
	const featured: Record<string, Component> = { Button, Switch, AvatarGroup, Input, Badge, Slider };
	const demos = import.meta.glob<{ default: Component }>('../examples/*.svelte');
	let { entry, list }: { entry: Entry; list: boolean } = $props();
	let Demo = $state.raw<Component>();
	function load(node: Element) {
		if (featured[entry.name]) return;
		const observer = new IntersectionObserver(
			([view]) => {
				if (!view.isIntersecting) return;
				observer.disconnect();
				void demos['../examples/' + entry.name + '.svelte']().then((m) => (Demo = m.default));
			},
			{ rootMargin: '250px' }
		);
		observer.observe(node);
		return () => observer.disconnect();
	}
</script>

<div class="tile" data-component={entry.slug}>
	{#if list}<entry.icon size={20} />{:else}
		<div class="sample" inert aria-hidden="true" {@attach load}>
			<div class="sample-inner">
				{const Example = $derived(featured[entry.name] ?? Demo)}
				{#if Example}<Example />{:else}<Skeleton width="6rem" />{/if}
			</div>
		</div>
	{/if}
	<a class="caption" href={'/components/' + entry.slug}>
		{entry.title}{#if list}<span>{entry.category}</span>{/if}<ArrowUpRight size={17} />
	</a>
</div>
