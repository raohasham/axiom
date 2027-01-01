# Axiom UI roadmap

## Baseline

The initial library targets Svelte 5. Its 68 examples cover 36 configured Axiom components, 31 compound component families from Bits UI and toast support from svelte-sonner. Browse `src/catalog.ts` for the index and `src/examples` for working examples. Each example also provides the source shown on its prerendered detail page.

The initial development pass added native controls, form label and validation wiring, configurable overlays, calendar controls, table sorting and fixed-height virtualization. Select and Combobox accept readonly application records and typed item snippets. The forwarding boundary passes only the option's value, label and disabled flag to each item. Browser tests cover input events without keydown, keyboard cancellation and focus management.

The repository includes typed package exports, style tokens, an optional CSS theme, dark mode, component search, local packaging instructions, Svelte guidelines and a standalone consumer check. The current verification commands and development requirements are in README.md.

## Accessibility, showcase and selection pass

The library now includes Sidebar and MultiSelect, bringing the catalog to 70 examples and 38 configured components. The new homepage uses real components. The catalog is at `/components`. Calendar offers month and year navigation. Card and Drawer support layout customization. The selection examples exercise virtual rendering with 10,000 records. TagInput validates committed tags and handles canceled resets. Keyboard access, form edge contrast, time targets and high-contrast feedback have regression coverage.

The [review](docs/accessibility-review.md) records the baseline, findings, fixes, manual checks and remaining limitations. Use `npm run test:a11y` after building. Set `AXIOM_MATRIX=1` to include Firefox and WebKit in browser tests.

## Next priorities

1. **Expand form coverage.** Add a fixture using a real server action and a schema adapter. Check fieldset disabling, external form ownership, controlled reset semantics, server errors and failed submissions. Keep the repeated-name, required tag and composition tests passing. Keep dependencies out of the base entry.
2. **Exercise each interaction family.** Add tests for nested menus in dialogs, focus restoration after removal, command search, disabled dates, date-range boundaries, non-English locale formatting, RTL and time zones. Include light, dark and forced-color modes. Give each component a failure-state example where applicable.
3. **Improve collection controls.** Add an asynchronous combobox recipe with stale response cancellation and tests for replaced, reordered and partially loaded data. Profile filtering and large chip counts. Keep selection identity stable across reloads.
4. **Extend data display.** Add table selection, pagination and accessible column visibility with a headless table adapter example. Preserve server sorting and add a paginated alternative to the virtual list.
5. **Expand the catalog.** Prioritize a grouped checkbox field with a legend, an accessible file drop zone with a native picker, and a stepper for multi-page forms. Evaluate split panes and tree views for concrete application workflows before adding them. Document keyboard behavior and form support with each feature. Add them only when the demos and tests are ready.
6. **Release readiness.** Automate the browser matrix alongside Chromium. Add CI with package and consumer builds, benchmark common imports, track gzip budgets, test minimum peer versions and complete manual assistive technology checks. Track upstream optional SvelteKit peer compatibility. Confirm naming and distribution rights with the owner before any release.

## Continuation

Start with the remote revision and the working tree. Preserve existing edits, fast-forward only when safe and review the latest priorities before implementing changes. Record meaningful progress here with the feature. Commit each coherent batch after its targeted checks. Run `npm run verify` on the combined work, inspect the diff and push verified commits without rewriting history. Keep npm publication and licensing decisions with the owner.
