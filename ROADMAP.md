# Axiom UI roadmap

## Baseline

The initial library targets Svelte 5. Its 68 examples cover 36 configured Axiom components, 31 compound component families from Bits UI and toast support from svelte-sonner. Browse `src/catalog.ts` for the index and `src/examples` for working examples. Each example also provides the source shown on its prerendered detail page.

The initial development pass added native controls, form label and validation wiring, configurable overlays, calendar controls, table sorting and fixed-height virtualization. Select and Combobox accept readonly application records and typed item snippets. The forwarding boundary passes only the option's value, label and disabled flag to each item. Browser tests cover input events without keydown, keyboard cancellation and focus management.

The repository includes typed package exports, style tokens, an optional CSS theme, dark mode, component search, local packaging instructions, Svelte guidelines and a standalone consumer check. The current verification commands and development requirements are in README.md.

## Accessibility, showcase and selection pass

The library now includes Sidebar and MultiSelect, bringing the catalog to 70 examples and 38 configured components. The new homepage uses real components. The catalog is at `/components`. Calendar offers month and year navigation. Card and Drawer support layout customization. The selection examples exercise virtual rendering with 10,000 records. TagInput validates committed tags and handles canceled resets. Keyboard access, form edge contrast, time targets and high-contrast feedback have regression coverage.

The [review](docs/accessibility-review.md) records the baseline, findings, fixes, manual checks and remaining limitations. Use `npm run test:a11y` after building. Set `AXIOM_MATRIX=1` to include Firefox and WebKit in browser tests.

## Remote search and hydration

The [AsyncCombobox example](src/examples/AsyncCombobox.svelte) brings the catalog to 71 examples and 39 configured components. The [integration guide](docs/integrations.md#searching-a-remote-directory) demonstrates a typed fetch loader. The implementation uses Svelte's abort signal, discards stale responses, keeps the submitted ID independent of the result page, and supports optional fixed-row virtualization. Plain Combobox can display externally ranked options with `filter={false}`.

The [remote search tests](tests/async-combobox.spec.ts) cover input composition, debounce, late successes and failures, Enter to retry, Escape, reopening the same query and clearing a required field. All four choice controls expose required state on the visible combobox. The consumer test inspects their server-rendered markup. Browser tests now wait for the layout to mount. A delayed-script test exercises the earlier WebKit date-range picker race.

## Consumer issue review

The [isolated package tests](tests/package-smoke.ts) install the tarball outside the checkout and check upstream declarations with `skipLibCheck: false`. The [compatibility setup](docs/integrations.md#checking-dependency-declarations) records the consumer type dependencies for [#8](https://github.com/raohasham/axiom/issues/8). This keeps the library runtime unchanged. Retest without the pins after upstream changes.

- [#1](https://github.com/raohasham/axiom/issues/1) and [#2](https://github.com/raohasham/axiom/issues/2) cover AvatarGroup metadata and per-tag HTML patterns. The [fixture](tests/fixtures/Consumer.svelte) exercises a client mount and hydration from actual server output.
- [#3](https://github.com/raohasham/axiom/issues/3), [#5](https://github.com/raohasham/axiom/issues/5) and [#7](https://github.com/raohasham/axiom/issues/7) cover reselection, parent dismissal and form reset. The Combobox default is now `allowDeselect={false}` for both renderers. See [choice behavior](docs/integrations.md#keeping-a-choice-valid) for migration advice.
- [#4](https://github.com/raohasham/axiom/issues/4) and [#6](https://github.com/raohasham/axiom/issues/6) cover disabled options and keyboard focus across data replacement. The [choice tests](tests/choices.consumer.ts) also exercise a required field with an unresolved ID, its recovery, replacement and an explicit saved record for [#9](https://github.com/raohasham/axiom/issues/9).

## Form ownership, calendars and uploads

The library has 41 configured components and 73 catalog entries. [CheckboxGroup](src/examples/CheckboxGroup.svelte) groups native inputs under a legend, validates the group and keeps disabled entries out of submissions. [FileDropzone](src/examples/FileDropzone.svelte) uses a native picker, typed file validation and removable entries. Its [browser tests](tests/file-dropzone.spec.ts) verify file bytes and order with a loopback multipart receiver. The example deliberately keeps files on the user's device.

- [#10](https://github.com/raohasham/axiom/issues/10) and [#11](https://github.com/raohasham/axiom/issues/11) cover open choices during fieldset disabling and reset. The [popup tests](tests/popup.consumer.ts) exercise both renderers, the first legend exception, a same-task interaction, canceled reset and late remote results.
- [#12](https://github.com/raohasham/axiom/issues/12) covers required fields assigned to an external form. The [ownership tests](tests/ownership.consumer.ts) check native validation before hydration, owner changes and repeated submissions. Root `form` takes precedence over the part-level form ID.
- [#13](https://github.com/raohasham/axiom/issues/13) covers partial-year calendar jumps. The [navigation tests](tests/navigation.spec.ts) check both boundaries, keyboard entry and selection, and detect clipped year labels at 320 CSS pixels.
- Run `npm run test:package -- --sizes` to measure isolated production consumers and assert that Button and NativeSelect exclude Bits UI and Sonner. Revisit the [measurements and trade-offs](docs/accessibility-review.md#consumer-bundle-measurements) after dependency changes.

## Follow-up issue review and data tables

- The [remote record tests](tests/remote-record.consumer.ts) confirm that choosing a refreshed record with an unchanged ID updates its label without duplicating change notifications (#14).
- The [upload](tests/file-dropzone.consumer.ts), [tag](tests/forms.consumer.ts) and [native binding tests](tests/native.consumer.ts) cover synchronous submission, trimmed minimum length, numeric clearing, duplicate files, accepted and canceled resets, string option values and group validation (#15, #16, #18, #19, #22, #26, #27, #32).
- The [navigation tests](tests/navigation.consumer.ts) check changed calendar bounds and filter broadening in both renderers (#17, #23). The [calendar guide](docs/integrations.md#partial-months-and-time-of-day) explains which months a timed cursor can reach and how to model day-only availability (#33).
- The [adapter tests](tests/part-props.consumer.ts) protect form submission when adapters set disabled or conflicting input properties (#20, #28). The [binding tests](tests/bindings.consumer.ts) check ref teardown and initially undefined choices (#21). The [type fixture](tests/fixtures/part-types.ts) rejects unsupported child snippets (#30).
- Source checks now include TypeScript lint probes, explicit narrowing, indexed access checks in the library and first-party runes mode (#24, #25, #29, #31). The minimum-version package test caught an additional popup positioning regression on spread updates. [Reselection tests](tests/choices.consumer.ts) check that the active row is inside the viewport.
- [DataTable](src/examples/DataTable.svelte) now supports local or server paging and keyed row selection. Tests cover partial pages, keyboard operation, locked rows, work across pages, server order, empty results and hydration. See the [server query integration](docs/integrations.md#tables-and-server-queries).

## Next priorities

1. **Expand form coverage.** Add a fixture using a real server action and a schema adapter. Exercise server-side multipart validation, upload cancellation and retry, server errors and failed submissions. Preserve the consumer checks for form ownership and resets. Keep the repeated-name, required tag and composition tests passing. Keep dependencies out of the base entry.
2. **Exercise each interaction family.** Add tests for nested menus in dialogs, focus restoration after removal, command search, disabled dates, date-range boundaries, non-English locale formatting, RTL and time zones. Include light, dark and forced-color modes. Give each component a failure-state example where applicable.
3. **Improve collection controls.** Test remote searches with a real paginated endpoint, authorization changes and a query-cache adapter. Exercise page-independent MultiSelect chips, permanent revocation and remounts with cached values. Profile filtering and large chip counts before adding a summary-only mode.
4. **Extend data display.** Build an accessible column chooser with a headless table adapter example. Preserve server order, page selection and keyboard focus when a column is removed. Profile large, paginated datasets before introducing row virtualization.
5. **Expand the catalog.** Build a stepper for multi-page forms with a named ordered list, current step, preserved state and focus management. Evaluate split panes and tree views for concrete application workflows before adding them. Document keyboard behavior and form support with each feature. Add them only when the demos and tests are ready.
6. **Release readiness.** Automate the browser matrix alongside Chromium. Track isolated import measurements and gzip budgets. Exercise the minimum date peer and complete manual assistive technology checks. Track upstream optional SvelteKit peer compatibility. Confirm naming and distribution rights with the owner before any release.

## Continuation

Start with the remote revision and the working tree. Preserve existing edits, fast-forward only when safe and review the latest priorities before implementing changes. Record meaningful progress here with the feature. Review open GitHub issues alongside the roadmap. Commit and push each coherent batch after its targeted checks, fetching before and after every push. Run `npm run verify` on the combined work and inspect the diff without rewriting history. Keep npm publication and licensing decisions with the owner.
