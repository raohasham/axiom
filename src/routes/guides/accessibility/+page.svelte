<svelte:head><title>Accessibility · Axiom UI</title></svelte:head>
<article class="docs">
	<div class="trail">Get started</div>
	<h1>Accessibility</h1>
	<p class="lede">
		Test the complete task with real content, in the theme and language your users will see.
	</p>
	<h2>Names and instructions</h2>
	<p>
		Give each field a visible label. <a href="/components/field">Field</a> provides a stable ID and description
		attributes to its control snippet. Connect errors to the relevant field. Pair status colors with text
		and give icon buttons explicit labels.
	</p>
	<h2>Focus and keyboard</h2>
	<p>
		Tab through your flow. Verify that focus remains visible and moves in reading order. Use arrow
		keys inside tabs, menus and radio groups. In <a href="/components/dialog">Dialog</a>, test that
		Tab stays inside, Escape closes, and focus returns to the trigger.
	</p>
	<h2>Custom rendering</h2>
	<p>
		When using a child snippet, preserve the supplied event handlers, role, ref and ARIA attributes.
		Use real buttons for actions and real links for destinations. Keep interactive controls out of
		tooltips.
	</p>
	<h2>Long lists</h2>
	<p>
		In a virtual select, focus stays on the control. Use Page Up or Page Down to move through
		options and Escape to cancel. For editable comboboxes, Home and End move the text cursor. Check
		option names, positions and selection announcements with your target screen reader. A read-only <a
			href="/components/virtual-list"
		>
			Virtual List
		</a> also needs a paginated alternative when users must search, print or read every row.
	</p>
	<h2>Before shipping</h2>
	<p>
		Test your colors in both modes, forced colors, reduced motion, text zoom, RTL layouts and narrow
		screens. Check your language and navigation with a screen reader. Automated accessibility checks
		cover only part of this work.
	</p>
</article>
