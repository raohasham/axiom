# Axiom UI

A Svelte 5 component library with TypeScript declarations, optional CSS and a searchable catalog. Each of the 73 catalog entries pairs a live example with its source, key properties and interaction guidance.

**Preview status** · The package is available from this checkout. There is no npm release. The repository currently specifies `UNLICENSED`. The owner must choose distribution terms before third-party reuse.

## Run the catalog

Use Node 24 and npm.

```sh
git clone https://github.com/raohasham/axiom.git
cd axiom
npm ci
npm run dev
```

The homepage at `/` has live examples using local sample data. Open `/components` for the complete catalog, or use Command or Control + K to jump to a component. The catalog includes light and dark modes and a [theme editor](src/routes/guides/theming/+page.svelte). Build the static site with `npm run build` and serve it with `npm run preview`.

## Try the local package

Run `npm pack` at the repository root. In an authorized test application with a Svelte-aware bundler and Svelte 5.57.1 or later in the 5.x line, use the path to the resulting archive.

```sh
npm install /path/to/axiom/raohasham-axiom-ui-0.1.0.tgz @internationalized/date@^3.8.1
```

For strict dependency declaration checks, see the [verified TypeScript setup](docs/integrations.md#checking-dependency-declarations) for Bits UI 2.24.5.

Add `data-axiom` to your document's html element to scope compound styles, including content portaled to the body. Import the theme once in the app entry or root layout. Set `data-theme="dark"` on the same element for the dark palette.

```svelte
<script lang="ts">
	import '@raohasham/axiom-ui/styles.css';
	import { Button, Field, Input, Stack } from '@raohasham/axiom-ui';

	let email = $state('');
</script>

<form method="post">
	<Stack>
		<Field label="Work email" hint="Use your company address.">
			{#snippet children(control)}
				<Input
					{...control}
					name="email"
					type="email"
					autocomplete="email"
					required
					bind:value={email}
				/>
			{/snippet}
		</Field>
		<Button type="submit">Subscribe</Button>
	</Stack>
</form>
```

### Which API should I use?

| Need                   | Entry point                      | Example                                                                                                                                  |
| ---------------------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Native form semantics  | `@raohasham/axiom-ui`            | [Field](src/examples/Field.svelte), [CheckboxGroup](src/examples/CheckboxGroup.svelte), [FileDropzone](src/examples/FileDropzone.svelte) |
| Configured controls    | `@raohasham/axiom-ui`            | [Select](src/examples/Select.svelte), [Calendar](src/examples/Calendar.svelte)                                                           |
| Custom composition     | `@raohasham/axiom-ui`            | [Dialog](src/examples/Dialog.svelte), [Tabs](src/examples/Tabs.svelte)                                                                   |
| Lower-level primitives | `@raohasham/axiom-ui/primitives` | Bits UI namespaces, including Select.Root and Calendar.Root                                                                              |
| Large collections      | `@raohasham/axiom-ui`            | [DataTable](src/examples/DataTable.svelte), [VirtualList](src/examples/VirtualList.svelte)                                               |
| Styling only           | `@raohasham/axiom-ui/tokens.css` | CSS variables without control rules                                                                                                      |

For an individual Axiom component, use a direct default import such as `import Button from '@raohasham/axiom-ui/components/Button.svelte'`. This skips the main module graph in development. Compound families are available through the root or primitives entry.

The package includes 41 Axiom components, 31 compound APIs backed by Bits UI and toast support from svelte-sonner. See the [component source](src/lib/components), [complete export list](src/lib/index.ts) and [examples](src/examples). Catalog code uses the internal `#lib` alias. The copy button in the catalog uses the installable package name.

Bits UI and svelte-sonner are the two direct runtime dependencies. Svelte and `@internationalized/date` are peers. The catalog uses SvelteKit, Geist, Lucide and Shiki as development dependencies. See the [production bundle measurements](docs/accessibility-review.md#consumer-bundle-measurements) for the cost of individual imports.

## Working with large lists

Pass `virtual` to Select, MultiSelect, Combobox or AsyncCombobox to render a fixed-height window. Use `virtual={{ height: 288, rowHeight: 48, overscan: 3 }}` to customize it. Select supports a typed `selected` snippet for the trigger. MultiSelect uses removable choices and repeated form fields. The [integration guide](docs/integrations.md) covers keyboard behavior, dimensions and the cost of filtering.

For server searches, [AsyncCombobox](src/examples/AsyncCombobox.svelte) accepts a typed loader and aborts superseded queries. Try the failure and retry flow at `/components/async-combobox`. The [fetch example](docs/integrations.md#searching-a-remote-directory) covers saved selections, accessible feedback and server ranking.

## Verify a change

```sh
npx playwright install chromium
npm run verify
```

To use a system browser instead, set `CHROMIUM_PATH` to its executable. The browser suite serves a production build on loopback port 4173. The package test installs a temporary Vite consumer from the generated archive, checks types and builds for both client and server. It requires registry access or a populated npm cache.

| Command                           | Purpose                                                                           |
| --------------------------------- | --------------------------------------------------------------------------------- |
| `npm run check`                   | Strict TypeScript and Svelte diagnostics, including warnings                      |
| `npm run lint`                    | Formatting across the project                                                     |
| `npm test`                        | Collection algorithms and edge cases                                              |
| `npm run package`                 | Svelte source, declarations, CSS and package validation                           |
| `npm run test:package -- --sizes` | Build isolated examples and check that simple controls exclude Bits UI and toasts |
| `npm run test:package`            | Package and consume the tarball in a separate Vite project                        |
| `npm run build`                   | Prerender the catalog and all detail routes                                       |
| `npm run test:browser`            | Keyboard, focus, forms, mobile navigation, hydration and selected axe checks      |

Run `npm run test:a11y` after building for a separate audit of every static route in both themes and a 320px reflow check. For additional browser engines, install them with `npx playwright install firefox webkit` and run `AXIOM_MATRIX=1 npm run test:browser`. See the [accessibility and engineering review](docs/accessibility-review.md) for limitations and manual checks.

Read the [Svelte guidelines](docs/svelte-guidelines.md), [integration notes](docs/integrations.md) and [roadmap](ROADMAP.md) before extending the library. The [catalog assets](docs/credits.md) stay out of the runtime package.
