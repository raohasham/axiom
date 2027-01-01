<script lang="ts">
	import type { PageProps } from './$types';
	import { alphabetical } from '../../../catalog.js';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ExternalLink from '@lucide/svelte/icons/external-link';
	import Code from '../../../site/Code.svelte';
	let { data }: PageProps = $props();
	let index = $derived(alphabetical.findIndex((e) => e.name === data.name));
	let entry = $derived(alphabetical[index]);
	let previous = $derived(alphabetical[index - 1]),
		next = $derived(alphabetical[index + 1]);
	let reset = $state(0);
</script>

<svelte:head>
	<title>{entry.title} · Axiom UI</title><meta name="description" content={entry.summary} />
</svelte:head>
<article class="docs">
	<div class="trail">
		<a href="/components">Components</a><ChevronRight size={14} />{entry.category}
	</div>
	<h1>{entry.title}</h1>
	<p class="lede">{entry.summary}</p>
	<div class="section-head">
		<h2>Preview</h2>
		<button class="square" aria-label="Reset demo" title="Reset demo" onclick={() => reset++}>
			<RotateCcw size={16} />
		</button>
	</div>
	<div class="live">
		<div class="demo" data-demo={entry.slug}>
			{#key reset}<data.Example />{/key}
		</div>
	</div>
	<h2>Usage</h2>
	<p>{entry.tip}</p>
	{#if data.source.includes('@lucide/svelte')}<p class="note">
			This example uses icons from <code>@lucide/svelte</code>. You can substitute your own.
		</p>{/if}
	{#key data.name}<Code source={data.source} highlighted={data.highlighted} />{/key}
	<h2>API reference</h2>
	<div class="reference">
		<table>
			<thead><tr><th>Property</th><th>Type or options</th><th>Default</th></tr></thead>
			<tbody>
				{#each entry.api as [property, type, initial] (property)}<tr>
						<td><code>{property}</code></td><td>{type}</td><td>{initial}</td>
					</tr>{/each}
			</tbody>
		</table>
	</div>
	{#if entry.api.some((row) => row[0].startsWith('Root.'))}
		<p>
			Compound component powered by Bits UI. See the <a
				href={'https://bits-ui.com/docs/components/' + entry.slug}
				target="_blank"
				rel="noreferrer"
			>
				full part reference <ExternalLink size={13} />
			</a> for keyboard behavior and customization.
		</p>
	{:else if entry.name === 'Toast'}<p>
			For promises, actions and custom content see <a href="https://svelte-sonner.vercel.app/">
				svelte-sonner
			</a>.
		</p>
	{:else}
		<p>
			Inspect the full TypeScript interface in <a
				href={'https://github.com/raohasham/axiom/blob/main/src/lib/components/' +
					entry.name +
					'.svelte'}
			>
				the {entry.title} source <ExternalLink size={13} />
			</a>.
		</p>
	{/if}
	<nav class="next" aria-label="More components">
		{#if previous}<a href={'/components/' + previous.slug}>
				<ArrowLeft size={16} />{previous.title}
			</a>{/if}{#if next}<a href={'/components/' + next.slug}>
				{next.title}<ArrowRight size={16} />
			</a>{/if}
	</nav>
</article>
