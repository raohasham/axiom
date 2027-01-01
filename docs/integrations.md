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

## Choice controls and large collections

| API                         | Use when                                                         | Value              |
| --------------------------- | ---------------------------------------------------------------- | ------------------ |
| `NativeSelect`              | The operating system should provide the picker and form behavior | string             |
| `Select`                    | Each option or the selected item needs custom markup             | string             |
| `Combobox`                  | People need to type to narrow the choices                        | string             |
| `MultiSelect`               | People can select several items and remove individual choices    | string array       |
| `Select` from `/primitives` | The application owns all parts, groups and interactions          | single or multiple |

Use unique, nonempty string values. Axiom uses the empty string as the unselected single value. Option snippets receive the original typed item and a selection boolean. Keep text in each option and keep interactive controls outside its content.

```svelte
<script lang="ts">
	import { Select, Combobox, MultiSelect, type VirtualOptions } from '@raohasham/axiom-ui';

	const projects = Array.from({ length: 10_000 }, (_, i) => ({
		value: String(i + 1),
		label: 'Project ' + (i + 1),
		team: i % 2 ? 'Design' : 'Engineering'
	}));
	const windowSize = { rowHeight: 48, height: 288, overscan: 3 } satisfies VirtualOptions;
	let project = $state('5000');
	let favorites = $state<string[]>([]);
</script>

<Select items={projects} label="Active project" name="project" bind:value={project} virtual>
	{#snippet selected(item)}{item.label} · {item.team}{/snippet}
	{#snippet option(item, selected)}
		<span>{item.label}</span>
		{#if !selected}<small>{item.team}</small>{/if}
	{/snippet}
</Select>
<Combobox items={projects} label="Find a project" bind:value={project} virtual={windowSize} />
<MultiSelect items={projects} label="Favorites" name="favorite" bind:value={favorites} virtual />
```

The default renders all options. Pass `virtual` to render a window of fixed 40px rows up to 240px high, with three extra rows per side. Pass an object to change those dimensions in CSS pixels. Use positive, finite dimensions. Overscan is a row count. Check text zoom, long localized labels and the smallest target device. Use ordinary rendering for wrapping content. The listbox stays mounted only while open by default.

The active option stays in the DOM during pointer scrolling. A window includes at most `ceil(height / rowHeight) + 2 * overscan + 2` rows, allowing one partially visible row and one separate active option. The component still holds all records, and local filtering can scan all of them. For changing remote data, debounce upstream, cancel stale requests and keep selected records available. A large number of selected chips still requires one element per selection.

Select and MultiSelect support arrows, Home, End, page keys and typeahead in the open list. Enter or Space selects. MultiSelect keeps the list open while toggling. In Combobox, Home and End edit text, Enter commits and Escape restores the last selection. Keep focus on the control. Provide field descriptions using `triggerProps` or `inputProps`. When overriding a trigger with a child snippet, forward the entire props object.

For MultiSelect pass `summary` and `removeLabel` to translate messages and `chip` to customize selected content. Read repeated entries with `formData.getAll('favorite')`. An empty optional choice list submits no entries. To reset an application-controlled selection, update its bound value from the form owner. The Bits UI hidden input mirrors component state.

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

An adapter can replace the getter, setter and error string with its own API. Validate submitted values on the server. A TagInput with a name emits repeated entries, read with `formData.getAll('topics')`. The TagInput draft is excluded from the submission. Required tags must be committed before submitting. A native reset restores the initial tags unless the reset was canceled. Use `requiredMessage`, `announce` and `removeLabel` to localize the control. An unchecked native checkbox or switch contributes no value. Controlled composite state should be reset in the owning form. Files use `FileList` in the browser and multipart encoding on submission.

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

## Navigation and surface customization

Use `Sidebar` for an inline navigation landmark. Each item needs a label and a unique href. Supply `current` from the router. A typed `icon` snippet can render the application's icon library. Use `bind:collapsed` when the surrounding grid needs to change size. Set `--ax-sidebar-width` and `--ax-sidebar-rail` to control widths. For small viewports, render an expanded sidebar inside `Drawer` with `collapsible={false}`. Close it on successful navigation. Keep the inactive navigation hidden from keyboard and screen-reader users.

Drawer accepts logical sides, a CSS `size`, `triggerProps`, `contentProps`, and `portalProps`. Size controls width for start and end, height for top and bottom. The theme also supports `--ax-drawer-size`. Card accepts a CSS `padding` and the variants `outline`, `elevated` and `soft`. Use real headings in its header snippet.

Set `navigation="select"` on Calendar to offer month and year jump controls. Supply localized labels in `monthProps`, `yearProps`, `previousProps` and `nextProps`. Keep the year choices aligned with the selectable range. Combine `minValue`, `maxValue`, `isDateDisabled` and `isDateUnavailable` with application-level validation. Use `--ax-calendar-day` for sizing. A custom `day` snippet should preserve the day number.

## Integration constraints

Axiom consumes Svelte as a peer. SvelteKit 3 runs the catalog. Bits UI 2.24.5 depends on runed 0.35, whose optional Kit peer currently declares Kit 2. A dependency audit using `npm ls @sveltejs/kit` may flag that peer despite successful installation. Keep the lockfile and recheck when updating Bits UI. The package smoke test builds without Kit in its own dependencies.
