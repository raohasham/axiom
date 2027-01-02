# Integrating Axiom UI

## Bindings and content

A component can own its state when you omit a prop. For two-way bindings, give the parent a defined initial value whenever the component declares a fallback. Svelte rejects an explicit undefined binding to a prop with a fallback. Use `$state('')` for empty IDs, `$state(false)` for open flags and `$state<string[]>([])` for TagInput, CheckboxGroup and MultiSelect. Select, MultiSelect, Combobox and AsyncCombobox can also display an empty selection while their value binding is undefined.

DOM refs can start undefined or null. Use `let save = $state<HTMLButtonElement>()` or `let save = $state<HTMLButtonElement | null>(null)` with `<Button bind:ref={save}>Save</Button>`. Access the node after mount, for example with `save?.focus()` in an event handler. Account for the ref clearing when conditional content unmounts.

Button and Field render children. Components that manage all of their own content reject a children snippet. Use named snippets such as `DataTable.empty` for a custom empty state.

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
| `AsyncCombobox`             | A remote service filters and ranks results                       | string             |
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

The active option stays in the DOM during pointer scrolling. A window includes at most `ceil(height / rowHeight) + 2 * overscan + 2` rows, allowing one partially visible row and one separate active option. The component still holds all records, and local filtering can scan all of them. Use AsyncCombobox for remote searches. A large number of selected chips still requires one element per selection.

Select and MultiSelect support arrows, Home, End, page keys and typeahead in the open list. Enter or Space selects. MultiSelect keeps the list open while toggling. In Combobox, Home and End edit text, Enter commits and Escape restores the last selection. When filtering removes the active row, a virtual Combobox keeps the new highlight as results broaden. Reordering results preserves an eligible highlighted ID. Keep focus on the control. Provide field descriptions using `triggerProps` or `inputProps`. When overriding a trigger with a child snippet, forward the entire props object.

For MultiSelect pass `summary` and `removeLabel` to translate messages and `chip` to customize selected content. Read repeated entries with `formData.getAll('favorite')`. An empty optional choice list submits no entries. To reset an application-controlled selection, update its bound value from the form owner. The Bits UI hidden input mirrors component state.

## Keeping a choice valid

Select and Combobox distinguish an empty value from a nonempty ID that cannot be resolved. When a record disappears, the control keeps the owner's ID, displays “Selection unavailable”, sets `aria-invalid` and adds an accessible description. Translate this text with `unavailable`. The named form control contributes an empty string during the gap. A required field blocks submission. A replacement updates the binding normally. The original label returns automatically if the item reappears before the user changes it.

For pagination or a partial response, pass a known, still valid record as `selectedItem`. Its value must equal the bound ID. Avoid using a cached record to override an explicit withdrawal. Validate permissions and availability again on the server. MultiSelect keeps its chips and repeated values when its page changes. Reconcile permanently removed selections in the owning application.

```svelte
<Select
	label="Project"
	name="project"
	required
	bind:value={projectId}
	items={page}
	selectedItem={savedProject}
	unavailable="Project unavailable. Choose another project."
/>
```

**Preview behavior change.** Reselecting the current Combobox option now keeps the selection by default with either renderer. Applications that relied on the ordinary renderer clearing it should pass `allowDeselect={true}`. A value change emits a single callback. Closing a popup from the parent clears the temporary filter. A native form reset restores the label matching the resulting bound value. Change the owner's binding in `onreset` to reset a controlled field to a specific record.

An accepted reset also dismisses open choice lists, clears the search draft and aborts outstanding remote work. Canceling the reset preserves the edit. Disabling an ancestor fieldset closes its popups and prevents pending interactions from changing the selection. The first legend follows native HTML fieldset behavior.

Virtual Select, Combobox and MultiSelect track a keyboard highlight by option value when the list changes. If that row becomes unavailable, navigation falls back to the eligible current selection or the first enabled row. A filtered search starts from an enabled match. Disabled rows cannot be committed by a key press.

## Searching a remote directory

Use [AsyncCombobox](../src/examples/AsyncCombobox.svelte) when a service owns matching, permissions and ranking. The demo simulates slow and failed requests locally. The following example expects an application endpoint that returns an array of people with unique, nonempty string IDs.

```svelte
<script lang="ts">
	import { AsyncCombobox, Field, type OptionLoader } from '@raohasham/axiom-ui';

	type Person = { value: string; label: string; team: string };
	let { initial }: { initial: Person } = $props();
	let value = $derived(initial.value);

	const search: OptionLoader<Person> = async (query, signal) => {
		const params = new URLSearchParams({ q: query, limit: '50' });
		const response = await fetch('/api/people?' + params, { signal });
		if (!response.ok) throw new Error('Directory request failed');
		const people: { id: string; name: string; team: string }[] = await response.json();
		return people.map(({ id, name, team }) => ({ value: id, label: name, team }));
	};
</script>

<Field label="Assignee" hint="Required. Enter at least two characters to search.">
	{#snippet children(control)}
		<AsyncCombobox
			label="Assignee"
			name="assignee"
			required
			load={search}
			selectedItem={initial}
			prompt="Enter at least two characters"
			bind:value
			inputProps={control}
			minChars={2}
			debounce={200}
			virtual={{ rowHeight: 48, height: 240 }}
		>
			{#snippet option(person)}
				<span>{person.label}</span><small>{person.team}</small>
			{/snippet}
		</AsyncCombobox>
	{/snippet}
</Field>
```

- **Loading.** The loader receives the trimmed query and an `AbortSignal`. By default the first character starts a 250 ms debounce. Set `minChars={0}` to request suggestions on open. Editing, closing, disabling or destroying the control cancels pending work. Pass the signal through to the HTTP or query client. A late result or error is ignored even when the client cannot cancel a request. Keep the loader reference stable.
- **Identity.** Supply a matching `selectedItem` for server rendering or a value set by the application. The control retains the last chosen record and leaves the submitted ID unchanged during editing. A matching result on a temporary page cannot resolve an unavailable ID until the user confirms the row. Confirming a renamed row with the same ID updates the display without emitting duplicate `onValueChange` or `onItemChange` callbacks. Escape and Tab restore the committed label. Only the returned page is displayed, in the original order. Virtualization bounds DOM work for that page. Limit response sizes on the server. The control has no page cache or infinite scrolling.
- **Events.** `onQueryChange` receives raw input, including composition drafts. `onValueChange` receives the committed string. `onItemChange` receives the record or `undefined` on deselection. Reselecting the current item keeps it by default. Use `allowDeselect` to let a user remove it. To clear from the form owner, set the bound value to the empty string and close any open popup.
- **Accessible feedback.** The list marks loading with `aria-busy`. A separate live region announces the prompt, loading, results, no matches and failures. Use `prompt`, `loading`, `empty`, `loadError` and `resultsLabel(count)` to translate this feedback. Include the Enter retry instruction in custom error text. Handle diagnostics via `onLoadError(error, query)` and keep raw server errors out of the UI. Style the listbox using `[data-ax="options"][data-load-state]` with `idle`, `loading`, `ready` or `error` and the existing theme tokens.

If an application already manages its own asynchronous query state, use `Combobox` with `filter={false}`, `onQueryChange`, `selectedItem` and `resultsLabel`. This preserves external ranking. The application owns cancellation, busy feedback and clearing stale rows in this setup. To keep form state separate from transient results, use `resolveSelection(value)` on Combobox. This replaces the default lookup in `items` and `selectedItem`. Return the matching committed record or `undefined`. Handle `onReselect(item)` to refresh a record when the user confirms its existing ID. Enabling deselection clears a resolved selection instead.

## Form libraries and server actions

Use `name`, `required`, `form`, `disabled`, native events and value bindings directly for native widgets. The Field snippet gives the control its label ID, error flag and description IDs. Use `triggerProps` on Select or MultiSelect and `inputProps` on Combobox or AsyncCombobox. Supply both `name` and `required` at the root for native validation of committed values. The visible control exposes `aria-required` and the named hidden field participates in form submission. Keep the component's required label consistent with the visible text.

To place a control outside its form or inside a different form, set `form` to the target form's ID on Select, MultiSelect, Combobox or AsyncCombobox. The visible control and its validation and submission fields follow that ID together, including after reassignment. A top-level `form` takes precedence over `triggerProps.form` or `inputProps.form`. The part-level settings also work on their own. A missing target ID leaves the control unassociated, as in HTML. Set `name` and `required` on the root for the committed ID. Combobox and AsyncCombobox support text and search inputs. They ignore conflicting names, read-only flags, validation requirements and unsupported types passed by adapters to the draft input.

Setting `disabled` on either the root or the visible part disables the entire control, including removal buttons and submitted fields. Re-enabling it restores the selection. Use `disabled` when a selection should be locked and excluded from submission.

```svelte
<form id="trip" method="post">
	<button type="submit">Save trip</button>
</form>

<Select form="trip" name="manager" label="Manager" items={people} required />
<MultiSelect form="trip" name="traveler" label="Travelers" items={people} />
```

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

An adapter can replace the getter, setter and error string with its own API. Validate submitted values on the server. A TagInput with a name emits repeated entries, read with `formData.getAll('topics')`. The TagInput draft is excluded from the submission. The HTML `pattern` and `minlength` constraints apply to each trimmed candidate before it becomes a tag. Use `minLengthMessage(minimum)` to translate the length error. A rejected draft stays editable and triggers no value callback. Validate any values supplied directly by the application separately. Required tags must be committed before submitting. A native reset restores the initial tags unless the reset was canceled. Use `requiredMessage`, `announce` and `removeLabel` to localize the control. An unchecked native checkbox or switch contributes no value. Controlled composite state should be reset in the owning form. Files use `FileList` in the browser and multipart encoding on submission.

### Checkbox groups

Use [CheckboxGroup](../src/examples/CheckboxGroup.svelte) for a short list of independent choices. It renders a native fieldset, legend, labels and checkboxes. The optional snippet receives the original typed record and a checked flag. Include readable label text and keep other interactive elements outside each label.

```svelte
<script lang="ts">
	import { CheckboxGroup } from '@raohasham/axiom-ui';
	const options = [
		{ value: 'email', label: 'Email', frequency: 'Daily' },
		{ value: 'app', label: 'In-app', frequency: 'Instant' }
	] as const;
	let value = $state(['email']);
</script>

<CheckboxGroup
	legend="Delivery channels"
	items={options}
	name="channel"
	bind:value
	required
	hint="Choose one or both channels."
>
	{#snippet option(item)}
		<span>{item.label}</span><small>{item.frequency}</small>
	{/snippet}
</CheckboxGroup>
```

- Each value must be unique. Read `formData.getAll('channel')` for enabled, checked choices in document order. The bound array can retain disabled or temporarily absent IDs. Supply `form` to associate the fieldset and every checkbox with a form elsewhere on the page.
- The native required attribute applies to individual checkboxes. Axiom instead uses browser constraint validation on the first enabled checkbox to require at least one enabled selection after hydration. A disabled group or one with no enabled options is inactive. Always enforce the rule on the server. Use `requiredLabel` and `requiredMessage` to translate the legend annotation and validation feedback.
- Use `error` to present a group-level server response. The application decides when to clear it. An uncanceled reset restores the initial array and clears local validation feedback. `onValueChange` receives a new array on a toggle or reset.
- Choose `orientation="horizontal"` for short labels that can wrap across rows. Set `--ax-checkbox-gap` on the fieldset to control spacing. Use `[data-part="options"]` and `[data-part="option"]` under `[data-ax="checkbox-group"]` for custom layouts.

### Partial months and time of day

Calendar follows the day grid and Previous and Next buttons when deciding which months to offer. With `CalendarDateTime`, navigation checks each month at the placeholder’s time of day. For a range from January 31 at 17:00 through March 1 at 10:00, a February cursor at noon can reach neither boundary day at noon. A 09:00 cursor can reach March, and an 18:00 cursor can reach January. A jump that exceeds the allowed range still clamps to the boundary without selecting a date.

For booking by day, convert the bounds, placeholder and selection to calendar dates in the intended time zone. Validate the time separately after the day is chosen. This example offers all three months.

```svelte
<script lang="ts">
	import { Calendar } from '@raohasham/axiom-ui';
	import { CalendarDateTime, toCalendarDate } from '@internationalized/date';
	const minValue = toCalendarDate(new CalendarDateTime(2026, 1, 31, 17));
	const maxValue = toCalendarDate(new CalendarDateTime(2026, 3, 1, 10));
	let placeholder = $state.raw(toCalendarDate(new CalendarDateTime(2026, 2, 15, 12)));
</script>

<Calendar calendarLabel="Booking" navigation="select" {minValue} {maxValue} bind:placeholder />
```

## Tables and server queries

Pass readonly records and a stable key function to DataTable. A column comparator enables the sort header. Supply `manualSort` and handle `onSortChange` to drive a server query while preserving the server's row order. Reset pagination on sort changes. Map the sort key to a server-side allowlist. For a headless table library, pass its visible row model and render cells through typed snippets. Application data fetching stays outside the table.

## File selection and uploads

Choose [FileInput](../src/examples/FileInput.svelte) for a plain browser picker or [FileDropzone](../src/examples/FileDropzone.svelte) for a drop target, per-file removal and client-side validation. Both bind a native `FileList`. Leave it uninitialized during server rendering, as in the [Svelte file binding guide](https://svelte.dev/docs/svelte/bind#input-bind:files).

```svelte
<script lang="ts">
	import { FileDropzone } from '@raohasham/axiom-ui';

	let files = $state<FileList>();
	let error = $state('');
</script>

<form action="/documents" method="post" enctype="multipart/form-data">
	<FileDropzone
		label="Supporting documents"
		hint="Select up to three PDF files of 2 MiB each."
		name="document"
		accept=".pdf"
		multiple
		required
		maxFiles={3}
		maxBytes={2 * 1024 * 1024}
		bind:files
		{error}
		onchange={() => (error = '')}
	/>
	<button type="submit">Send documents</button>
	<button type="reset">Reset</button>
</form>
```

- A selection replaces all previous files. Dropping several files on a single-file input reports the problem and leaves the previous selection untouched. Other errors leave the files available for removal and block native submission. Application code must clear a server-provided `error` when appropriate.
- Read repeated entries with `formData.getAll('document')`. The browser may submit an empty file with an empty name when an optional picker is empty. For a manual fetch, pass the FormData as the body and let the browser set the multipart boundary. Pass an AbortSignal for upload cancellation.
- The picker remains keyboard accessible. A drop or removal dispatches bubbling input and change events. The native input reflects the new files and their validity before `oninput` and `onchange` run, so an upload handler can call `event.currentTarget.form?.requestSubmit()` synchronously. Reset uses the owning form. To clear from application code on the client, assign `files = new DataTransfer().files`. Use `form` to associate a picker with a separate form. File names are rendered as text.
- The component checks file extensions, MIME alternatives, wildcards, file count and bytes per file. Client metadata is untrusted. Enforce authorization, size limits, content checks and storage policy at the server. Axiom never reads file contents or initiates an upload.
- Use the `prompt(dragging)` and `file(item, index)` snippets for noninteractive content. Keep action buttons outside the prompt. Translate errors with `formatProblem`, `requiredMessage` and `removeLabel`. Set `--ax-dropzone-height`, `--ax-dropzone-border` and `--ax-dropzone-active` on the surrounding theme.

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

Set `navigation="select"` on Calendar to offer month and year jump controls. Supply localized labels in `monthProps`, `yearProps`, `previousProps` and `nextProps`. The selectors omit years and months entirely outside the inclusive range at the cursor’s time of day. A jump past a boundary or a change in availability moves the navigation placeholder to the closest permitted date. Only selecting a day changes the chosen value. Keep custom month and year lists in sync with the dates users can reach. Avoid disabling every day of a visible month with a custom predicate if keyboard users need to enter the grid. Combine `minValue`, `maxValue`, `isDateDisabled` and `isDateUnavailable` with application-level validation. Use `--ax-calendar-day` for sizing. A custom `day` snippet should preserve the day number.

### Partial months and time of day

Calendar follows the day grid and Previous and Next buttons when deciding which months to offer. With `CalendarDateTime`, navigation checks each month at the placeholder’s time of day. For a range from January 31 at 17:00 through March 1 at 10:00, a February cursor at noon can reach neither boundary day at noon. A 09:00 cursor can reach March, and an 18:00 cursor can reach January. A jump that exceeds the allowed range still clamps to the boundary without selecting a date.

For booking by day, convert the bounds, placeholder and selection to calendar dates in the intended time zone. Validate the time separately after the day is chosen. This example offers all three months.

```svelte
<script lang="ts">
	import { Calendar } from '@raohasham/axiom-ui';
	import { CalendarDateTime, toCalendarDate } from '@internationalized/date';
	const minValue = toCalendarDate(new CalendarDateTime(2026, 1, 31, 17));
	const maxValue = toCalendarDate(new CalendarDateTime(2026, 3, 1, 10));
	let placeholder = $state.raw(toCalendarDate(new CalendarDateTime(2026, 2, 15, 12)));
</script>

<Calendar calendarLabel="Booking" navigation="select" {minValue} {maxValue} bind:placeholder />
```

## Tables and server queries

Use a stable, unique row key for every record. Set `selection={{ rowLabel: (row) => row.name }}` and bind `selectedKeys` to keep selection across filters and pages. The header checkbox changes only enabled rows on the visible page. Use `selection.isDisabled` to protect individual rows.

Set `pagination={{ pageSize: 25 }}` for local paging and bind `page` to a one-based page number. For server queries, pass `pagination={{ pageSize: 25, totalRows }}` and supply only the requested page in server order. Use `onPageChange` and `onSortChange` to request data and reset the page when the query changes. Cancel obsolete requests so late responses cannot overwrite newer results.

## Integration constraints

Axiom consumes Svelte as a peer. SvelteKit 3 runs the catalog. Bits UI 2.24.5 depends on runed 0.35, whose optional Kit peer currently declares Kit 2. A dependency audit using `npm ls @sveltejs/kit` may flag that peer despite successful installation. Keep the lockfile and recheck when updating Bits UI. The package smoke test builds without Kit in its own dependencies.

### Checking dependency declarations

The [isolated consumer](../tests/package-smoke.ts) installs the archive under the system temporary directory. It runs TypeScript with `skipLibCheck: false`. With Bits UI 2.24.5 and its svelte-toolbelt dependency, declarations reference `csstype` and the `NodeJS` namespace. For this dependency set, install the compatible development types in the consuming project.

```sh
npm install --save-dev --save-exact csstype@3.1.3 @types/node@24.19.5
```

If the consumer restricts `compilerOptions.types`, include `node` alongside its existing entries. The Vite fixture uses `["vite/client", "node"]`. Newer csstype releases can lack aliases referenced upstream, including `BlockOverflow`. Review this compatibility setup when updating Bits UI. Axiom does not import Node APIs into browser components.

Run `npm run test:package -- --browser` to exercise both a client mount and hydration from the packed library. The fixture uses port 4174 and the project Playwright configuration. `npm run verify` includes this check.

### Native form compatibility

`NumberInput` yields `undefined` when cleared and preserves zero. `NativeSelect` reads the string submitted by the browser, even when an option was written with a numeric value. Use unique string values and mark the reset default with `selected`.

The packed consumer compiles every component for client and server and treats compiler warnings as failures. Run `npm run test:package -- --minimum --browser` to repeat the consumer suite on the exact minimum Svelte peer version.
