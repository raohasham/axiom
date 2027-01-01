<script lang="ts">
	import { CalendarDate, type DateValue } from '@internationalized/date';
	import { Calendar, Card, Slider, Switch, IconButton, Button, Drawer, Progress } from '#lib';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Blocks from '@lucide/svelte/icons/blocks';
	import Check from '@lucide/svelte/icons/check';
	import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
	import HardDrive from '@lucide/svelte/icons/hard-drive';
	import Waves from '../site/Waves.svelte';
	import Revenue from '../site/Revenue.svelte';
	import Team from '../site/Team.svelte';
	import { catalog } from '../catalog.js';

	const palette = [
		['Blue', '#2855ed', '#89a8ff'],
		['Violet', '#7140df', '#baa0ff'],
		['Pink', '#c32b73', '#ff99cb'],
		['Orange', '#ba4b0e', '#ffa270'],
		['Green', '#087a52', '#59dba8'],
		['Graphite', '#323744', '#c2c7d3']
	];
	let color = $state(0),
		radius = $state(9),
		cache = $state(12);
	let day = $state.raw<DateValue | undefined>(new CalendarDate(2026, 6, 12));
	let used = $derived(56 + cache);
	const alerts = [
		{ name: 'New comments', enabled: true },
		{ name: 'Email digest', enabled: false },
		{ name: 'Security updates', enabled: true }
	];
	let preferences = $state(alerts.map((item) => ({ ...item })));
</script>

<svelte:head>
	<title>Axiom UI · Svelte 5 component library</title>
	<meta
		name="description"
		content="Explore customizable Svelte 5 components, keyboard-friendly interactions, live demos and typed APIs."
	/>
</svelte:head>
<section class="hero" aria-labelledby="hero-heading">
	<Waves />
	<a class="release" href="/components">
		<span class="pulse"></span>v0.1.0<i></i>{catalog.length} components<ChevronRight size={14} />
	</a>
	<h1 id="hero-heading">Beautiful UI for <span>Svelte 5</span></h1>
	<p>
		Accessible, customizable Svelte components with typed APIs, live examples, and themes you
		control.
	</p>
	<div class="actions">
		<a class="primary-cta" href="/guides/installation">Get started <ArrowRight size={17} /></a>
		<a href="/components"><Blocks size={17} />Browse components</a>
	</div>
</section>

<section
	class="showcase"
	aria-label="Interactive examples"
	style:--ax-accent={color ? palette[color][1] : undefined}
	style:--ax-radius={radius + 'px'}
	style:--preview-dark={palette[color][2]}
>
	<Revenue />
	<Team />
	<Card class="dates">
		<Calendar bind:value={day} locale="en-US" weekdayFormat="short" calendarLabel="Schedule" />
	</Card>
	<Card class="settings">
		<div class="row">
			<h2>Notifications</h2>
			<a class="jump" href="/components/switch">Switch <ChevronRight size={14} /></a>
		</div>
		{#each preferences as item (item.name)}
			<label>{item.name}<Switch bind:checked={item.enabled} /></label>
		{/each}
	</Card>
	<Card class="customize">
		<div class="row">
			<h2>Customize theme</h2>
			<IconButton
				label="Reset preview theme"
				size="sm"
				onclick={() => {
					radius = 9;
					color = 0;
				}}
			>
				<RotateCcw size={16} />
			</IconButton>
		</div>
		<div class="swatches" role="group" aria-label="Accent color">
			{#each palette as [name, hex], index (name)}
				<button
					aria-pressed={color === index}
					aria-label={name}
					style:--swatch={hex}
					onclick={() => (color = index)}
				>
					{#if color === index}<Check size={17} />{/if}
				</button>
			{/each}
		</div>
		<div class="row">Corner radius <span>{radius}px</span></div>
		<Slider label="Corner radius" min={0} max={18} bind:value={radius} />
	</Card>
	<Card class="storage">
		<div class="row">
			<h2>Storage</h2>
			<HardDrive size={18} />
		</div>
		<p role="status"><strong>{used} GB</strong> of 100 GB used</p>
		<Progress label="Storage used" value={used} />
		<Drawer
			title="Storage usage"
			description="Explore sample storage for this workspace."
			size="23rem"
			triggerProps={{ class: 'manage' }}
		>
			{#snippet trigger()}Manage storage{/snippet}
			{#snippet children(close)}
				<p>Files · 40 GB</p>
				<p>Backups · 16 GB</p>
				<p role="status">Local cache · {cache} GB</p>
				<Button variant="outline" onclick={() => (cache = cache ? 0 : 12)}>
					{cache ? 'Clear sample cache' : 'Restore sample cache'}
				</Button>
				<Button onclick={close}>Done</Button>
			{/snippet}
		</Drawer>
	</Card>
</section>
<footer>
	<a href="/components">Explore all {catalog.length} components <ArrowRight size={16} /></a>
</footer>

<style>
	.hero {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: clamp(54px, 5vw, 82px) 20px clamp(58px, 5.3vw, 88px);
	}
	.hero::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -2;
		pointer-events: none;
		background: radial-gradient(circle, var(--dot) 0.85px, transparent 1px) center / 19px 19px;
		mask-image: linear-gradient(to right, #000, transparent 45% 55%, #000);
	}
	.release {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 5px 10px 5px 13px;
		color: var(--muted);
		font-size: 12px;
		font-weight: 510;
		border: 1px solid var(--stroke);
		border-radius: 999px;
		text-decoration: none;
		box-shadow: 0 1px 2px #13296808;
		background: var(--base);
	}
	.release:hover {
		color: var(--blue);
		border-color: currentColor;
	}
	.release i {
		background: var(--stroke);
		height: 13px;
		width: 1px;
		margin-inline: 2px;
	}
	.pulse {
		width: 6px;
		height: 6px;
		background: var(--blue);
		border-radius: 50%;
		box-shadow: 0 0 0 3px var(--tint);
	}
	h1 {
		font-size: clamp(48px, 6vw, 88px);
		font-weight: 670;
		line-height: 1.06;
		letter-spacing: -0.058em;
		word-spacing: 0.025em;
		margin: 23px 0 18px;
	}
	h1 span {
		color: var(--blue);
		white-space: nowrap;
	}
	.hero p {
		font-size: clamp(17px, 1.44vw, 20px);
		line-height: 1.55;
		color: var(--muted);
		letter-spacing: -0.022em;
		max-width: 27em;
		text-wrap: balance;
	}
	.actions {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 31px;
	}
	.actions a {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		gap: 9px;
		color: var(--ink);
		height: 46px;
		padding: 0 20px;
		background: var(--base);
		border-radius: 10px;
		text-decoration: none;
		font-size: 15px;
		font-weight: 550;
		letter-spacing: -0.018em;
		border: 1px solid var(--ax-line);
		box-shadow: 0 2px 4px #1116300d;
	}
	.actions .primary-cta {
		background: var(--ax-accent);
		color: var(--ax-on-accent);
		border-color: #1845d6;
		box-shadow:
			inset 0 1px #ffffff2b,
			0 3px 6px #2955ed30;
	}
	.actions a:hover {
		background: var(--faint);
	}
	.actions .primary-cta:hover {
		background: #1645de;
	}
	.showcase {
		width: min(calc(100% - 72px), 1190px);
		margin: auto;
		display: grid;
		grid-template-columns: 1.05fr 1.09fr 0.96fr;
		gap: 21px;
		--demo-ink: var(--ax-accent);
	}
	:global(html[data-theme='dark']) .showcase {
		--demo-ink: var(--preview-dark);
	}

	.showcase :global([data-ax='card']) {
		min-width: 0;
		padding: clamp(18px, 1.75vw, 26px);
		border-radius: calc(var(--ax-radius) * 1.7);
		border-color: var(--stroke);
		box-shadow:
			0 6px 24px #15254c07,
			0 2px 5px #15254c06;
	}
	.showcase :global(h2) {
		font-size: 17px;
		letter-spacing: -0.035em;
		font-weight: 610;
	}
	.showcase :global(.row),
	:global(.settings) label {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 6px;
	}
	.showcase :global(.row) {
		min-height: 32px;
	}
	.showcase :global([data-ax='select']),
	.showcase :global(.invite) {
		min-height: 32px;
		width: auto;
		gap: 10px;
		padding: 0 11px;
		font-size: 13px;
		font-weight: 480;
		border-radius: calc(var(--ax-radius) * 0.85);
		border-color: var(--ax-line);
		box-shadow: 0 1px 2px #14172b0a;
	}
	.showcase :global(.invite) {
		gap: 5px;
	}
	.showcase :global(.team [data-ax='select']) {
		min-width: 85px;
	}
	.showcase :global([data-ax='chevron']) {
		width: 6px;
		height: 6px;
		color: var(--muted);
	}
	.showcase :global([data-ax='card'].dates) {
		padding: 19px 21px;
	}
	.showcase :global([data-ax='calendar']) {
		border: 0;
		padding: 0;
		box-shadow: none;
		width: 100%;
		--ax-calendar-day: 2.18rem;
	}
	.showcase :global([data-calendar-header]) {
		font-size: 16px;
		letter-spacing: -0.025em;
		margin: 0 0 12px;
	}
	.showcase :global([data-calendar-header] button) {
		font-size: 21px;
		min-height: 29px;
		border: 1px solid var(--ax-line);
		box-shadow: var(--ax-shadow);
	}
	.showcase :global([data-calendar-grid]) {
		width: 100%;
	}
	.showcase :global([data-calendar-day]) {
		margin: auto;
		width: 100%;
		height: 2.18rem;
		aspect-ratio: auto;
	}
	.showcase :global([data-calendar-head-cell]) {
		font-size: 12px;
		width: 14.2857%;
	}
	.showcase :global([data-outside-month]) {
		opacity: 1;
		color: var(--muted);
	}
	.jump,
	footer a {
		display: inline-flex;
		gap: 4px;
		align-items: center;
		font-weight: 500;
		text-decoration: none;
	}
	.jump {
		font-size: 13px;
		color: var(--muted);
	}
	.jump:hover,
	footer a:hover {
		text-decoration: underline;
	}
	:global(.settings) label {
		margin-top: 19px;
		cursor: pointer;
	}
	.swatches {
		display: flex;
		gap: clamp(7px, 1vw, 14px);
		margin: 18px 4px;
		flex-wrap: wrap;
	}
	.swatches button {
		display: grid;
		place-items: center;
		background: var(--swatch);
		color: white;
		border: 0;
		border-radius: 50%;
		width: 29px;
		height: 29px;
		cursor: pointer;
	}
	.swatches button[aria-pressed='true'] {
		box-shadow:
			0 0 0 3px var(--ax-surface),
			0 0 0 5px var(--demo-ink);
	}
	:global(.customize) .row span,
	:global(.storage) p {
		color: var(--muted);
		font-size: 14px;
	}
	:global(.storage) p {
		margin: 13px 0 12px;
	}
	:global(.storage) strong {
		font-weight: 550;
		color: var(--ink);
	}
	.showcase :global(.manage) {
		margin-top: 22px;
		width: 100%;
	}
	footer {
		text-align: center;
		padding: 44px 0 68px;
		font-size: 16px;
	}
	@media (max-width: 1080px) {
		.showcase {
			width: calc(100% - 38px);
			gap: 14px;
			grid-template-columns: 1fr 1.12fr 1fr;
		}
		.showcase :global([data-ax='card']) {
			padding: 16px;
		}
	}
	@media (max-width: 945px) {
		.showcase {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			max-width: 780px;
		}
	}
	@media (max-width: 680px) {
		h1 {
			font-size: clamp(37px, 11vw, 64px);
			text-wrap: balance;
			max-width: 8em;
		}
		h1 span {
			display: block;
		}
		.hero {
			padding: 50px 16px 58px;
		}
		.hero p {
			font-size: 16px;
			max-width: 25em;
		}
		.actions {
			gap: 9px;
			margin-top: 24px;
		}
		.actions a {
			padding: 0 13px;
			height: 43px;
			font-size: 14px;
			gap: 6px;
		}
		.showcase {
			grid-template-columns: minmax(0, 1fr);
			max-width: 440px;
			width: calc(100% - 32px);
		}
	}
	@media (max-width: 375px) {
		.actions a {
			font-size: 13px;
			padding: 0 11px;
		}
		.actions a :global(svg) {
			display: none;
		}
		.showcase :global(h2) {
			font-size: 15px;
		}
		.showcase :global(.revenue [data-ax='select']) {
			padding: 0 7px;
			gap: 6px;
		}
	}
</style>
