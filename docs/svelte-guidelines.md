# Svelte engineering guidelines

The current development stack uses Svelte 5.64, SvelteKit 3 and @sveltejs/package 4. The library supports the Svelte 5 range declared in package.json. Consult the [official best practices](https://svelte.dev/docs/svelte/best-practices) on upgrades and check the minimum supported release before adopting newer syntax.

## State belongs to an owner

- Use plain constants for static data. Introduce [`$state`](https://svelte.dev/docs/svelte/$state) for mutable state observed by markup. Prefer immutable replacement with `$state.raw` for large records or external class instances.
- Use [`$derived`](https://svelte.dev/docs/svelte/$derived) or `$derived.by` for pure filtering, formatting and state computed from props. Destructuring an initial prop into a separate variable captures a snapshot.
- Restrict [effects](https://svelte.dev/docs/svelte/$effect) to synchronization with external systems. Handle user intent in event handlers. Clean up timers, observers, subscriptions and listeners. Effects run on the client and must never be necessary for the initial HTML.
- Declare [`$bindable`](https://svelte.dev/docs/svelte/$bindable) for documented two-way channels. Accept controlled values and unbound defaults. Choose a fallback only when the caller can always bind a defined value. Avoid mutating ordinary object and array props.
- Preserve ownership in form adapters with [function bindings](https://svelte.dev/docs/svelte/bind#Function-bindings). Test clearing a value and changes initiated by an external parent.
- Keep per-request and per-instance state local. Use [typed context](https://svelte.dev/docs/svelte/context) for related components, scoped to their root. Never store user data in module-level state during SSR. See [SvelteKit state management](https://svelte.dev/docs/kit/state-management).

## Component contract

1. Use TypeScript, [`$props`](https://svelte.dev/docs/svelte/$props), snippets and callback props. Use the modern event attributes such as `onclick`. Prefer explicit custom events such as `onSortChange` to dispatchers.
2. Model native wrappers with [svelte/elements](https://svelte.dev/docs/svelte/typescript#Typing-wrapper-components). Omit conflicting properties, document value types and preserve form, ARIA, data attributes, classes, attachments and native handlers. If a component owns a handler, compose the caller's handler and honor cancellation when applicable.
3. Spread caller props before the invariants the wrapper must own. A button defaults to `type="button"`. Icon-only controls need an accessible name. A native label must target the actual control. Use [`$props.id()`](<https://svelte.dev/docs/svelte/$props#$props.id()>) for hydration-safe associations.
4. Use typed [snippets](https://svelte.dev/docs/svelte/snippet) and [`{@render}`](https://svelte.dev/docs/svelte/@render) for custom content. Generic components should preserve application row and option types. Export a named type when declaration inference reaches dependency internals. Validate the generated declarations from a consumer.
5. Prefer [class arrays and conditional objects](https://svelte.dev/docs/svelte/class) and [reactive declaration tags](https://svelte.dev/docs/svelte/declaration-tags) in templates. Use stable data keys for [each blocks](https://svelte.dev/docs/svelte/each). Numeric keys are appropriate for permanent positions such as PIN slots. A key block is appropriate for an explicit demo reset.
6. Prefer [attachments](https://svelte.dev/docs/svelte/@attach) with cleanup for DOM integrations. Use the document and window elements for declarative global events. Keep browser APIs out of module initialization.
7. Keep application records out of DOM spreads. Forward supported fields explicitly and offer typed snippets for custom presentation. Test server HTML and the mounted DOM with unrelated fields such as `hidden`.
8. For a Bits UI child snippet, apply all supplied props to a single element of the expected type. Retain event composition, references, IDs and focus handling. Verify the result with only the keyboard.

## Styling and interaction

Use `data-ax` for Axiom controls and `data-part` for structural hooks. Keep optional CSS in the axiom layer, scoped to those hooks or an explicit `data-axiom` ancestor for compound parts. Document new public variables. Use logical properties, visible focus, forced colors, reduced motion and sufficient text and non-text contrast. Check long translated labels and narrow viewports. Keep CSS out of JavaScript entry points.

Prefer native form controls and validation when suitable. For widgets with custom semantics, consult the relevant [WAI-ARIA Authoring Practices pattern](https://www.w3.org/WAI/ARIA/apg/patterns/). Cover accessible names, keyboard selection, focus entry and restoration, disabled options, Escape, inert content and error messages. Automated checks complement screen-reader and device testing.

## Performance and packaging

- Keep application dependencies, icons, highlighting and routing outside src/lib. Use relative ESM imports with extensions. Export named modules, preserve CSS side effects, and check unused components disappear from consumer builds.
- Keep sorting and filtering pure and avoid work for inactive controls. Window long collections only when row dimensions are predictable. Provide a non-windowed path for print, search and accessibility when the application requires it. Measure actual rendered nodes and bundle output.
- Verify server rendering and hydration without client-only initial conditions. Choose explicit time zones and locales for deterministic snapshots. Browser state belongs in mount callbacks or event handlers.
- Follow [SvelteKit packaging](https://svelte.dev/docs/kit/packaging) and [performance](https://svelte.dev/docs/kit/performance). Version 4 emits distinct dist/src and dist/types trees. Keep every export mapped to its declaration and implementation. Test the actual npm tarball.
- Avoid experimental compiler features in consumer-facing files. Treat removed properties, changed defaults, altered bindings, CSS hooks and minimum versions as API changes.

## Keyboard navigation in collections

- When options can unmount, calculate navigation from the complete ordered data. Keep selection, the keyboard cursor and the scroll offset distinct. A highlighted option may be unselected. A selected option may be outside the viewport.
- Follow the [combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) and [listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/). When focus stays on a control, its active descendant must resolve to a mounted option in the controlled list. Expose each virtual option's position and the filtered collection size.
- Store a virtual cursor by stable value with an index hint for ordinary navigation. Reconcile it after list replacement, reorder and disabled updates. Recheck availability at commit time. Use a [writable derived value](https://svelte.dev/docs/svelte/$derived#Overriding-derived-values) for an editing draft scoped to an open popup. Use a DOM effect for external scrolling. Exclude pointer-only highlight changes from scrolling dependencies. Test with a stationary mouse during keyboard scrolling.
- Keep editable text operations available, handle composition and cancellation, and provide a way to clear a search. Cover empty, disabled, filtered, replaced and reordered data. Check selection after submitting a form.
- Keep descriptive, unique page titles and test focus when following a link or closing a portal. Consult [SvelteKit accessibility](https://svelte.dev/docs/kit/accessibility) for route announcements and focus management.

## Native forms and portals

- Preserve native form association on every submitted field. Test controls inside a different form, a later owner change, and a missing target. Check both `checkValidity()` and the entries returned by `new FormData(form)` before and after hydration.
- For portaled controls, check `matches(':disabled')` on the visible input or trigger when committing an interaction. It accounts for disabled fieldsets and their first legend. Dismiss an open popup when the owning control becomes disabled. Keep mutation observers off closed controls.
- Use [Svelte file bindings](https://svelte.dev/docs/svelte/bind#input-bind:files) with an uninitialized `FileList` for SSR. Create a `DataTransfer` only on the client to replace files. Keep the native input focusable and give its visible picker a focus outline. Validate multipart bytes with a local test endpoint.
- Respect cancelable [form resets](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reset_event). Use the shared reset helper for additional UI state and cover both programmatic reset and a user pressing a reset button. A canceled reset must leave edits intact.

## Asynchronous options and hydration

- Read [`getAbortSignal()`](https://svelte.dev/docs/svelte/svelte#getAbortSignal) synchronously inside the effect that starts the request. Pass it to the loader and guard both success and failure paths for clients that ignore cancellation. Clean up debounce timers on rerun and destruction. Keep server rendering independent of client effects.
- Treat returned arrays as immutable snapshots. Invalidate the previous list immediately on a query change so Enter cannot commit a stale row. Keep the submitted ID and selected label independent of the visible page. Defer queries during text composition.
- Follow [Svelte testing guidance](https://svelte.dev/docs/svelte/testing). In browser tests use `visit` from `tests/visit.ts` for full page loads. The layout marks the main landmark on mount. Check prerendered content separately from interactive controls. Use a controlled clock to exercise slow and reordered responses.

## Definition of done

Add the implementation or compound export, optional styles, a runnable src/examples file and a catalog entry with a description, key properties and interaction notes. Add a regression test for expected behavior. Run `npm run verify` from a clean install. Inspect the catalog in both themes and check keyboard-only operation. Record caveats and next priorities in ROADMAP.md.

## Compiler and type checks

- Use runes for first-party Svelte templates, including static examples. The SvelteKit Vite config imports [the compiler options](../scripts/compiler-options.ts) for the catalog and its tooling. Dependencies retain independent mode detection. See the [Svelte compiler options](https://svelte.dev/docs/svelte/svelte-compiler#CompileOptions).
- Run `npm run lint` for formatting, parsed TypeScript checks and strict library checks with `noUncheckedIndexedAccess`. Handle a missing array element before reading its properties. Keep an option and its position together when building a virtual window.
- Narrow untrusted values at the boundary. Avoid explicit `any`, double assertions through `unknown` and TypeScript suppressions. Use an explained `@ts-expect-error` only for a negative type test that would fail if the package started accepting an unsupported prop.
- Check both ends of the supported Svelte range. `npm run verify` covers the development version. `npm run test:package -- --minimum --browser` tests an isolated consumer with the minimum compiler and runtime.
