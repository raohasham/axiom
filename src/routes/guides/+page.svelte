<script lang="ts">
	import { catalog } from '../../catalog.js';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
</script>

<svelte:head><title>Introduction · Axiom UI</title></svelte:head>
<article class="docs">
	<div class="trail">Get started</div>
	<h1>Introduction</h1>
	<p class="lede">
		Axiom UI is a typed component library for Svelte 5. Browse <a href="/components">
			{catalog.length} examples
		</a> to try the APIs and copy the source.
	</p>
	<h2>Choose a starting point</h2>
	<p>
		Native controls like <a href="/components/input">Input</a> support browser form submission and
		validation. Use <a href="/components/field">Field</a> to connect a control to a visible label,
		hint and error message. For multiple related choices,
		<a href="/components/checkbox-group">Checkbox Group</a> provides a shared legend and validates the
		enabled selections.
	</p>
	<p>
		For a frequently used pattern such as <a href="/components/combobox">Combobox</a>, supply your
		own items and bind the selected value. For more control over the markup, import the underlying
		Bits UI parts from <code>@raohasham/axiom-ui/primitives</code>.
	</p>
	<p>
		Compound components like <a href="/components/dialog">Dialog</a> let you own the markup while
		Bits UI handles interactions. The <code>child</code> snippet passes through behavior and accessibility
		attributes. Spread the entire props object onto one compatible element.
	</p>
	<h2>Choose a list control</h2>
	<p>
		Use <a href="/components/native-select">Native Select</a> for platform behavior,
		<a href="/components/select">Select</a>
		to customize each row, <a href="/components/combobox">Combobox</a> for local text search,
		<a href="/components/async-combobox">Async Combobox</a> to query a server, or
		<a href="/components/multi-select">Multi Select</a> for removable choices.
	</p>
	<p>
		Try the 10,000-item examples. Pass <code>virtual</code> for fixed-height options. Set
		<code>{'virtual={{ rowHeight: 48, height: 288, overscan: 3 }}'}</code> to show six rows with a buffer
		for scrolling. Leave it off when labels need to wrap. Filtering still scans the full array.
	</p>
	<h2>Plan for growth</h2>
	<p>
		Use <a href="/components/data-table">Data Table</a> with typed columns and server-side sorting,
		or <a href="/components/virtual-list">Virtual List</a> for fixed-height rows. The examples use stable
		row keys and leave fetching to the application.
	</p>
	<nav class="next"><a href="/guides/installation">Installation <ArrowRight size={16} /></a></nav>
</article>
