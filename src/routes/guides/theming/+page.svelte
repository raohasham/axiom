<script lang="ts">
	import { Button, Stack, Slider } from '#lib';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Check from '@lucide/svelte/icons/check';
	import Code from '../../../site/Code.svelte';
	let accent = $state('#2855ed'),
		radius = $state(8);
	const colors = ['#2855ed', '#7241d9', '#06704d', '#b52755', '#20222a'];
	let css = $derived(`[data-axiom] {
  --ax-accent: ${accent};
  --ax-on-accent: #ffffff;
  --ax-radius: ${radius}px;
}`);
</script>

<svelte:head><title>Theming · Axiom UI</title></svelte:head>
<article class="docs">
	<div class="trail">Get started</div>
	<h1>Theming</h1>
	<p class="lede">Customize a whole app or a single section with inherited CSS variables.</p>
	<h2>Try the tokens</h2>
	<div class="live">
		<Stack align="center" gap="1.5rem" style="width:min(100%, 19rem)">
			<Stack direction="row" align="center">
				{#each colors as color (color)}<button
						aria-label={'Accent ' + color}
						aria-pressed={accent === color}
						style:background={color}
						onclick={() => (accent = color)}
					>
						{#if color === accent}<Check size={16} />{/if}
					</button>{/each}
			</Stack>
			<Stack style="width:100%" gap=".35rem">
				Corner radius · {radius}px<Slider
					label="Corner radius"
					min={0}
					max={20}
					bind:value={radius}
				/>
			</Stack>
			<Stack direction="row" style={'--ax-accent:' + accent + ';--ax-radius:' + radius + 'px'}>
				<Button
					onclick={() => {
						accent = colors[0];
						radius = 8;
					}}
				>
					Reset theme
				</Button><Button
					variant="outline"
					onclick={() => (accent = colors[(colors.indexOf(accent) + 1) % colors.length])}
				>
					Next color
				</Button>
			</Stack>
		</Stack>
	</div>
	<Code source={css} language="CSS" />
	<h2>Light and dark</h2>
	<p>
		Set <code>data-theme="dark"</code> alongside <code>data-axiom</code> to switch palettes. For a nested
		theme, place both attributes on the same ancestor. Portals inherit from their destination. Set tokens
		on the document root or use a portal target inside your theme.
	</p>
	<h2>Control contrast and spacing</h2>
	<p>
		Use <code>--ax-control-border</code> for form edges, <code>--ax-focus</code> for focus
		indicators and <code>--ax-track</code> for sliders and switches. Check each against adjacent
		colors in both themes. Keep decorative separators on <code>--ax-line</code>.
	</p>
	<p>
		Set <code>--ax-calendar-day</code> for the day size and <code>--ax-sidebar-width</code> or
		<code>--ax-sidebar-rail</code>
		for expanded and compact navigation. Drawer accepts a <code>size</code> prop and inherits
		<code>--ax-drawer-size</code> at its portal.
	</p>
	<h2>Bring your own styles</h2>
	<p>
		The full theme uses the <code>axiom</code> cascade layer. Unlayered application CSS can override
		it. For tokens alone import <code>@raohasham/axiom-ui/tokens.css</code>. Target a specific part
		with <code>data-ax</code> or pass a class to the component.
	</p>
	<nav class="next"><a href="/guides/accessibility">Accessibility <ArrowRight size={16} /></a></nav>
</article>

<style>
	button {
		border: 0;
		color: white;
		display: grid;
		place-items: center;
		width: 2rem;
		height: 2rem;
		border-radius: 50%;
	}
</style>
