# Axiom UI accessibility and engineering review

**Baseline** [85aa4f8](https://github.com/raohasham/axiom/commit/85aa4f8). The original catalog had 68 examples. The expanded site has 73 component routes, a homepage, a catalog and four guides. The library remains a development preview. Real assistive technology testing, consumer integration and the distribution decision are still open.

## Verification scope

The Chromium audit of [80dd94c](https://github.com/raohasham/axiom/commit/80dd94c) passed 158 page and theme combinations across 79 prerendered pages, up from 152 combinations at baseline. This includes page titles and narrow-layout checks. The [calendar test](../tests/navigation.spec.ts) separately compares each selector with its intrinsic width because a native select can clip its text without causing horizontal page overflow. After improving open-state semantics, separate light and dark scans revisited quick search, both date pickers, the choice popups and empty results. All three engines exercised the 10,000-record selection workflows. These tests use simulated input and accessibility-tree assertions. Manual screen-reader and real device testing remain outstanding.

## Findings addressed

Priority reflects impact on completing a task. The baseline scan included both themes, full documents and 320 CSS pixel layouts. The five affected light-theme routes were Button Group, Skeleton, Time Field, Time Range Field and Virtual List. The form defect came from an interaction test. The first dark-theme pass also captured intermediate colors during transitions. The repeatable audit now sets the theme before loading the document and requests reduced motion.

| Priority | Evidence and user impact                                                                                                                                                              | Change and regression check                                                                                                                                                                                                                                                         |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High     | A required TagInput with zero committed tags accepted a nonempty draft. The form was valid while `FormData.getAll('topics')` was empty. A native reset left the selected tags behind. | [TagInput](../src/lib/components/TagInput.svelte) validates committed tags, announces changes, restores initial values on reset and honors cancellation. [Form tests](../tests/accessibility.spec.ts) cover composition, removal, draft text and repeated fields.                   |
| High     | The only scrollable element in Virtual List had no explicit keyboard focus target. The 10,000th record could be unreachable without a pointer.                                        | The named region defaults to `tabindex=0`. The test focuses it and reaches the last customer with End. Provide a paginated alternative when users need access to the entire collection.                                                                                             |
| High     | Form borders reused decorative separators at 1.29 to 1 against white and 1.56 to 1 on the dark surface. The dark accent was 2.93 to 1 against its surface.                            | [Tokens](../src/lib/tokens.css) separate field edges, focus and track colors. Field edges now measure 3.52 to 1 and 5.36 to 1. Focus measures 6.66 to 1 and 9.20 to 1. [Contrast tests](../tests/contrast.test.ts) exercise both palettes. Custom palettes need independent checks. |
| Medium   | Editable time segments were as small as 16.6 by 20.3 CSS pixels, with neighboring targets too close for the spacing exception.                                                        | [Compound styles](../src/lib/compounds.css) give editable segments a 24px minimum target. The audit includes the WCAG 2.2 AA rules.                                                                                                                                                 |
| Medium   | The zoom reset button omitted its visible percentage from its name. The skeleton example applied an accessible label to a generic div.                                                | The percentage now leads the button name. The loading example has a named group. Spinner includes actual status text. The shortcut hint is separate from the Quick search name.                                                                                                     |
| Medium   | Keyboard selection over a virtualized list could jump to a newly mounted row underneath a stationary pointer in WebKit.                                                               | [VirtualOptions](../src/lib/internal/VirtualOptions.svelte) ignores stationary pointer moves and keeps the active row mounted during scrolling. [Selection tests](../tests/selection.spec.ts) exercise both renderers, disabled items, typing and active descendant references.     |

A separate interactive pass opened overlays and empty search states. The two date-picker examples exposed unnamed dialogs. They now label the popups and mark their structural calendar headers as presentational. The empty combobox placed a status node directly inside a listbox. A disabled option now communicates the empty result visually and an adjacent live region handles the announcement. The quick search results are keyboard focusable and show a focus outline.

Axe also flags a best-practice landmark advisory for content portaled directly to the body, including open select menus and tooltip content. This needs contextual review with assistive technology. Applications can set a scoped portal target inside an appropriate landmark. Check clipping, stacking and modal isolation before changing the destination.

The showcase skip link targets a focusable main landmark. Scroll padding accounts for the sticky header. The global shortcut ignores other modal tasks and IME composition. Sidebar preserves named links, the current page and toggle focus in its compact state.

## Remote search and browser readiness

The previous WebKit trace showed a key press reaching prerendered calendar markup before the application mounted. The browser suite now waits for a mount marker. A regression test holds back JavaScript, checks the original server-rendered trigger, then releases the scripts and opens the named dialog with Enter.

The Bits UI hidden field carries native validation for named choice controls using their nearest form. Axiom also exposes required state on the visible Select, MultiSelect, Combobox and AsyncCombobox controls. The [consumer check](../tests/package-smoke.ts) verifies server output for all four. The [remote directory](../src/examples/AsyncCombobox.svelte) illustrates field errors, keyboard retry and a programmatic clear action with focus restoration. Typing alone does not satisfy a required selection.

Remote requests can finish in any order. The [interaction tests](../tests/async-combobox.spec.ts) simulate a loader that ignores cancellation. A stale success or failure must leave current results alone. No stale option should remain active during debounce. Repeating an identical search after selection must start a fresh request. Review live announcements with assistive technology for abrupt status changes and slow responses.

## Form and calendar review

- **Disabled controls.** A portaled option can outlive the enabled state of its trigger. The choice controls check native disabled state at commit time and watch ancestor fieldsets only while open. The native first legend remains usable. Keyboard and pointer paths share the same commit guard.
- **Resets.** An accepted reset closes the popup and clears the draft. The async loader receives cancellation. A canceled reset preserves the edit. The form owner chooses the reset value for a controlled choice.
- **Form ownership.** Bits UI 2.24.5 generates submission inputs for the nearest form. For an explicit owner Axiom supplies a native select containing just the committed IDs and redirects validation focus to the visible control. Firefox retained stale `:invalid` styling when an empty option was mutated in place. Keying the option by ID corrected that behavior. The [form tests](../tests/ownership.consumer.ts) check both the validation result and the selector.
- **Calendars.** Bits UI 2.24.5 sets the placeholder year directly. Axiom limits it to the allowed range before notifying the binding and callback. In a narrow calendar the selectors wrap so the year remains legible. Arbitrary application predicates can still disable every day in a month. Test custom restrictions with a keyboard.
- **Attachments.** The [file workflow](../tests/file-dropzone.spec.ts) exercises keyboard selection, size and type errors, accessible descriptions, removal, cancellation and native multipart encoding. The client checks metadata only. Server validation and authorization belong to the application.

## Dynamic forms and navigation

- CheckboxGroup describes its error at the group and exposes the invalid state on the checkboxes. Both a callback and a bubbling change handler can synchronously submit. Test the first enabled checkbox as the validation target while toggling another box.
- Inspect the committed form entries as well as the visible label when a choice is disabled or a draft is in progress. Repeat after reassignment to a different form. A disabled chip must have a disabled removal button.
- With a virtual combobox, narrow the search until the highlighted result disappears, then broaden it. Check the active descendant, the committed ID and the actual submitted value. A DOM match alone can miss a popup that has lost its anchor.
- For calendars, tighten both ends of the range independently. Confirm an enabled keyboard target, a matching month selector and an unchanged selection. Check [time-of-day behavior](integrations.md#partial-months-and-time-of-day) for bookings.
- For DataTable, use Space on the page checkbox and individual rows. Check the mixed state, visible page summary and preservation of disabled or off-page selections. Test the status announcements manually with a screen reader before release.

## Performance and API review

- **Large lists.** Opening 10,000 records at Project 6000 mounted 12 options. The configured customer search mounted seven at the top. These observations are specific to the examples. The tests bound rendered rows and validate the active option against the controlled list. Selection, filtering and data preparation still operate on the full array. Only use fixed-height rows when text fits.
- **Loading cost.** A desktop production preview requested about 158 KiB of JavaScript on the homepage and 118 KiB in the catalog at initial load. These are approximate sums of locally gzipped script files requested by a fresh page, including SvelteKit and site code. They do not predict a consumer's bundle. The homepage has several live widgets.
- **API boundaries.** Select, MultiSelect and Combobox accept readonly application records. They forward label, value and disabled state to the primitive and preserve the original record for snippets. Never put extra focusable controls in option content. MultiSelect exposes separate removal buttons. Controlled composite resets remain the form owner's responsibility.
- **Server rendering.** The homepage and demos use deterministic data. Calendar examples specify a locale and starting date. The package smoke test checks generated declarations, direct imports, the primitives entry, generic snippets, a Vite client build and actual server output in a separate consumer project. Minimum peer versions and real SvelteKit actions still need their own fixtures.
- **Portals and themes.** Put theme scope at the portal destination. Confirm focus, selected, invalid, disabled and pressed states at the application level. A color change alone is insufficient feedback. Test the same interactions in Windows High Contrast and with reduced motion.

## Consumer bundle measurements

Run `npm run test:package -- --sizes` to reproduce the [isolated builds](../tests/bundle-sizes.mjs). Each example mounts a separate production Svelte app. The totals include the Svelte runtime and all JavaScript chunks, compressed individually with Node gzip. CSS, fonts and the showcase are excluded. The sample versions were Svelte 5.64.0, Vite 8.4.6 and Bits UI 2.24.5.

| Example                                         | JavaScript, gzip bytes | Includes Bits UI |
| ----------------------------------------------- | ---------------------: | ---------------- |
| Static HTML button in Svelte                    |                 10,346 | No               |
| Axiom Button, named import                      |                 18,394 | No               |
| Axiom Button, component subpath                 |                 18,394 | No               |
| Axiom NativeSelect                              |                 18,476 | No               |
| Bits UI Select with trigger, portal and options |                 51,898 | Yes              |
| Axiom Select                                    |                 56,008 | Yes              |
| Axiom Calendar                                  |                 40,180 | Yes              |

These are whole application sizes. Shared code makes the marginal cost in an existing application different. The raw select is a smaller feature set. Its roughly 4.0 KiB gap to Axiom Select includes differences in markup, virtualization, form handling and Svelte helpers. No example included Sonner. The import check fails if simple controls start including the interaction library or if any sample pulls in toast code.

Use NativeSelect for straightforward platform menus and Select for rich option content or keyboard navigation across a virtual collection. Keep the shared focus and positioning implementation while measuring actual use. A Chromium run of the 10,000-project demo mounted 9–13 options during Home, 100 Down presses and End. This measures DOM size. Profile initialization, filtering and scrolling on representative devices before drawing latency conclusions.

## Source comparison

Versions here describe the review. Recheck on upgrades.

| Reference inspected                                                                                                                                                                                      | Decision for Axiom                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Svelte 5.64 best practices](https://svelte.dev/docs/svelte/best-practices), [attachments](https://svelte.dev/docs/svelte/@attach), [SvelteKit accessibility](https://svelte.dev/docs/kit/accessibility) | Keep application state local. Use derived data and typed snippets, DOM synchronization for validation and scroll, attachment cleanup, stable IDs and unique page titles. Treat compiler accessibility warnings as build failures.                            |
| [Bits UI 2.24.5 Select](https://bits-ui.com/docs/components/select) and its installed trigger, item and hidden-input implementation                                                                      | Keep the normal renderer for variable-height items. The primitive's open-list keyboard navigation uses mounted nodes. A virtual list needs a separate data cursor and a mounted active descendant. Preserve the root form integration and popup positioning. |
| [Melt 0.44.0](https://github.com/melt-ui/next-gen), including its Select builder                                                                                                                         | Keep highlighted and submitted values separate. Allow custom rendering while preserving the behavior and ARIA attributes on the actual control.                                                                                                              |
| [TanStack Svelte Virtual 3.14.7](https://tanstack.com/virtual/latest/docs/framework/svelte/svelte-virtual), including its adapter source                                                                 | Keep the fixed-row path small and explicit. Use a measurement-aware adapter for variable heights, sticky groups and complex scrolling. Those features require their own keyboard and resize tests.                                                           |

## Reproduce and extend

1. Install dependencies and browser engines with `npm ci` and `npx playwright install chromium firefox webkit`.
2. Run `npm run verify` for formatting, Svelte diagnostics, unit tests, packaging, a consumer build, prerendering and Chromium tests.
3. Run `npm run test:a11y` against the built site. It discovers all static HTML routes, checks both themes, route titles, 320px reflow and axe rules tagged for WCAG A and AA through 2.2 and best practices. Use `npm run test:a11y -- --reporter=html` to retain a report with incomplete-rule targets for manual review. Incomplete findings require judgment, including text over gradients and offscreen links.
4. Run `AXIOM_MATRIX=1 npx playwright test selection async-combobox navigation accessibility showcase` for the added workflows in Chromium, Firefox and WebKit. The open-list axe check runs in Chromium only. Use `AXIOM_MATRIX=1 npm run test:browser` for the entire suite in all three engines.

## Component priorities

Prioritize additions that remove repeated application work and have a clear accessible interaction model. Keep server communication, validation schemas and app-specific permissions in integration examples.

| Application task            | Available now                                             | Next improvement and acceptance criteria                                                                                                       |
| --------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Sign-up and profile editing | Field, PasswordInput, CheckboxGroup, PinInput, TagInput   | Check a failed SvelteKit server action, group-level server errors, automatic focus placement and retry.                                        |
| Searching a directory       | Select, Combobox, AsyncCombobox, MultiSelect, VirtualList | Test server pagination, page replacement and authorization changes while preserving selected IDs. Revalidate permissions on submit.            |
| Managing many records       | DataTable with row selection and pagination, Toolbar      | Column visibility controls that retain focus and an example with a headless table adapter.                                                     |
| Uploading documents         | FileInput, FileDropzone, Progress, Alert                  | A server integration with upload cancellation, per-file progress, permissions, content validation and retry.                                   |
| Onboarding and checkout     | Breadcrumbs, Field, Progress, Dialog                      | A stepper using an ordered list and `aria-current="step"`. Preserve data and focus the first error or next heading on navigation.              |
| Dashboard navigation        | Sidebar, Drawer, NavigationMenu, Command                  | A responsive shell example with one active navigation landmark, dismissal on route changes, a skip link and focus restoration on cancellation. |
| Scheduling                  | Calendar, range calendars, date and time pickers          | A booking example covering unavailable dates inside a range, translated controls and daylight saving boundaries.                               |

Tree views, resizable panels and carousels need specific use cases, keyboard specifications and touch testing before expanding the public API. A chart on the homepage is an example composition. It does not introduce a charting dependency in the library.

## Before release

- **Screen readers.** Test NVDA with Firefox, VoiceOver with Safari and TalkBack with Chrome. Confirm each label and value, selection count, filtered position, invalid draft message and removal announcement. Test Escape and focus restoration after a portal closes. Include empty and disabled collections. An axe pass cannot establish WCAG conformance.
- **Real input and localization.** Verify long translated labels, RTL calendars, non-Latin composition, screen magnification, 200% text resizing, 400% browser zoom and touch scrolling on actual devices. The narrow viewport check alone does not exercise these conditions.
- **Forms and data.** Add a SvelteKit action with server validation, external form ownership, disabled fieldsets and a failed submission. Exercise native reset alongside bound selection and large numbers of selected chips. Test before supporting variable-height virtualization.
- **Release engineering.** Capture bundle budgets, automate the browser matrix, test minimum peer versions and follow the transitive optional Kit peer mismatch described in [integrations](integrations.md). Distribution remains subject to owner-approved licensing and package publication.

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WAI-ARIA combobox guidance](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) and [listbox guidance](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) when interpreting failures.
