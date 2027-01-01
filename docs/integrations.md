# Integrating Axiom UI

## Choose the right layer

Axiom components use standard Svelte and have no dependency on SvelteKit routing. Bits UI handles interaction patterns such as focus containment, roving tabindex, dismissal and positioning. Axiom exposes its compound parts directly where that composition is useful. The [Bits UI child snippet](https://bits-ui.com/docs/child-snippet) can wrap an Axiom button without creating nested interactive elements.

```svelte
<script lang="ts">
	import { Button, Dialog } from '@raohasham/axiom-ui';
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button {...props}>Account</Button>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Portal>
		<Dialog.Overlay />
		<Dialog.Content>
			<Dialog.Title>Account</Dialog.Title>
			<Dialog.Description>Your current plan is active.</Dialog.Description>
			<Dialog.Close>Close</Dialog.Close>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
```

For multiple selection, import `Select` from `@raohasham/axiom-ui/primitives` and compose `Select.Root type="multiple"` with its parts. The configured `Select` at the root entry point implements single selection. Raw parts use their own hooks and can require additional application styles.

## Form libraries and server actions

Use `name`, `required`, `form`, `disabled`, native events and value bindings directly for native widgets. The Field snippet gives the control its label ID, error flag and description IDs. For Select pass these into `triggerProps`, for Combobox into `inputProps`. Keep the component's required label consistent with the visible text.

```svelte
<script lang="ts">
	import { Field, Input } from '@raohasham/axiom-ui';

	let model = $state({ email: '' });
	function setEmail(value: string) {
		model.email = value.toLowerCase();
	}
</script>

<Field label="Email">
	{#snippet children(control)}
		<Input {...control} name="email" type="email" bind:value={() => model.email, setEmail} />
	{/snippet}
</Field>
```

An adapter can replace the getter, setter and error string with its own API. Validate submitted values on the server. A TagInput with a name emits repeated entries, read with `formData.getAll('topics')`. An unchecked native checkbox or switch contributes no value. Controlled composite state should be reset in the owning form. Files use `FileList` in the browser and multipart encoding on submission.

## Tables and server queries

Pass readonly records and a stable key function to DataTable. A column comparator enables the sort header. Supply `manualSort` and handle `onSortChange` to drive a server query while preserving the server's row order. Reset pagination on sort changes. Map the sort key to a server-side allowlist. For a headless table library, pass its visible row model and render cells through typed snippets. Application data fetching stays outside the table.

## Dates, portals and themes

Keep a single compatible installation of `@internationalized/date`. Prefer CalendarDate for date-only input and convert to a timestamp only with a chosen time zone. Supply deterministic locale and placeholder values when prerendering. The [date guide](https://bits-ui.com/docs/dates) explains the distinction between date, time and zoned values.

Import the full stylesheet for Axiom controls and compound styles. The design uses semantic CSS variables inspired by the [shadcn-svelte theming guide](https://shadcn-svelte.com/docs/theming) and [Skeleton's theme system](https://www.skeleton.dev/docs/svelte/get-started/core-api). No Tailwind compilation is required.

```css
[data-axiom] {
	--ax-accent: #6741ca;
	--ax-on-accent: #fff;
	--ax-radius: 0.625rem;
}
[data-axiom][data-theme='dark'] {
	--ax-surface: #191824;
	--ax-text: #faf9ff;
}
```

The default portal target is the body. Set the scope on html, or set `portalProps={{ to: '#my-theme' }}` on Drawer, Combobox or Select. A custom portal target should allow overflow. When using CSS layers, define layer order before your imports. Unlayered rules have priority over the theme, including unlayered resets.

## Integration constraints

Axiom consumes Svelte as a peer. SvelteKit 3 runs the catalog. Bits UI 2.24.5 depends on runed 0.35, whose optional Kit peer currently declares Kit 2. A dependency audit using `npm ls @sveltejs/kit` may flag that peer despite successful installation. Keep the lockfile and recheck when updating Bits UI. The package smoke test builds without Kit in its own dependencies.
