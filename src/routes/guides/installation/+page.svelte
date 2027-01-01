<script lang="ts">
	import Code from '../../../site/Code.svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	const pack = `git clone https://github.com/raohasham/axiom.git
cd axiom
npm ci
npm pack`;
	const install =
		'npm install /path/to/axiom/raohasham-axiom-ui-0.1.0.tgz @internationalized/date@^3.8.1';
	const example = `<script lang="ts">
  import '@raohasham/axiom-ui/styles.css';
  import { Button } from '@raohasham/axiom-ui';

  let count = $state(0);
<\/script>

<Button onclick={() => count++}>Votes · {count}</Button>`;
</script>

<svelte:head><title>Installation · Axiom UI</title></svelte:head>
<article class="docs">
	<div class="trail">Get started</div>
	<h1>Installation</h1>
	<p class="lede">
		Use a Svelte 5.57.1 or newer Svelte 5 application with a Svelte-aware bundler. The library works
		in SvelteKit and plain Vite projects.
	</p>
	<h2>1. Build a local package</h2>
	<p>
		This preview is distributed from source. With Node 24 and npm, run these commands outside your
		app.
	</p>
	<Code source={pack} language="Terminal" />
	<h2>2. Install it in your application</h2>
	<p>
		From your app directory, replace the path with the archive created above. Keep one copy of the
		date library so date objects have consistent types.
	</p>
	<Code source={install} language="Terminal" />
	<h2>3. Enable the theme</h2>
	<p>
		Put <code>data-axiom</code> on your document’s <code>&lt;html&gt;</code> element for compound
		and portaled components. In SvelteKit this lives in <code>src/app.html</code>. Import the
		stylesheet once in the root layout or application entry point.
	</p>
	<Code source={example} />
	<p>
		The catalog uses <code>@lucide/svelte</code> for some examples. Axiom itself has no icon or Tailwind
		dependency.
	</p>
	<nav class="next"><a href="/guides/theming">Theming <ArrowRight size={16} /></a></nav>
</article>
