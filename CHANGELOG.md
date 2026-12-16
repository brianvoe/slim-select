# Changelog

All notable changes to Slim Select are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.8.0]

### Fixed

- `keepOrder`: `getSelected()`, `beforeChange`, and `afterChange` now follow the order options were clicked in. The
  click order was lost from the third click on ([#728](https://github.com/brianvoe/slim-select/issues/728), also
  reported in [#565](https://github.com/brianvoe/slim-select/issues/565) and
  [#611](https://github.com/brianvoe/slim-select/issues/611)). Form submission still follows option order; the
  `keepOrder` docs show how to submit in selection order
- `keepOrder`: `setSelected()` with the same values in a new order now reorders the chips, and `setData()` keeps the
  order when the new options have no ids
- `events.search`: closing the dropdown, adding an option, or picking a result right after typing no longer replaces the
  options with the results of an empty search ([#730](https://github.com/brianvoe/slim-select/issues/730))
- A chip no longer goes missing when its item is removed and selected again before the chip finishes animating out
- Replacing selected items in one `setSelected()` call no longer leaves the chips out of order, and chips now follow the
  options when `setData()` reorders them

### Changed

- React and Vue: multi-select values are emitted in option order, or in click order with `keepOrder`. They used to be
  sorted alphabetically, which also sorted the parent's array in place
- Selected chips render faster in large multi-selects: selecting 1000 options at once takes less than half the time it
  did in 4.7.0

## [4.7.0]

### Fixed

- Vue: a `<SlimSelect>` under `v-if` or `v-else` no longer breaks the page when it's removed or swapped
  (`NotFoundError: Failed to execute 'insertBefore' on 'Node'`, then a cascade of null errors). Slim Select's dropdown
  sat beside the `<select>`, outside Vue's tree, and was gone before Vue placed the replacement. It only showed in
  production builds, where the template comment that made the root a fragment is stripped
- Vue: in a keyed `v-for`, each dropdown now moves with its select when the list reorders

### Changed

- Vue: the component's root is now a `<div class="ss-vue" style="display: contents">` around the `<select>`, so layout
  is unchanged. Attributes (`class`, `id`, `name`, `aria-*`) still land on the `<select>`. Code that read the
  component's `$el` as the `<select>` should use `getSlimSelect()` or query for the `select` inside it

## [4.6.4]

### Fixed

- Clicking an option in an already-open list no longer changes the selection after the control is disabled
  ([#725](https://github.com/brianvoe/slim-select/pull/725))
- Select all and addable no longer change the selection after the control is disabled

## [4.6.3]

### Fixed

- The results announcement no longer counts a hidden placeholder. A search that returns nothing but that placeholder now
  shows the no-results message ([#719](https://github.com/brianvoe/slim-select/issues/719))

## [4.6.2]

### Changed

- Multi-select: Backspace in an empty search field highlights the last selected value. A second Backspace removes it
  ([#722](https://github.com/brianvoe/slim-select/pull/722))

## [4.6.0]

### Added

- With `showSearch: false`, typing a letter or digit jumps to the matching option, the same way a native `<select>`
  does. Characters typed within about a second build a prefix, and repeating a letter cycles through matches. Enter or
  Space still confirms the highlight ([#718](https://github.com/brianvoe/slim-select/issues/718))

## [4.5.0]

### Added

- The native `<select>` `title` attribute is now carried over to the rendered control, so browser tooltips keep working
  after SlimSelect replaces the select. Changes to the title are picked up and reflected automatically
  ([#717](https://github.com/brianvoe/slim-select/issues/717))

## [4.4.0]

### Changed

- Empty searches now reach the `events.search` callback instead of being swallowed. This makes it possible to load
  results as soon as the dropdown opens (`beforeOpen: () => select.search('')`) or when the field is cleared, and lets
  the callback decide what "no search" means. Return the `catalog` argument (`if (searchValue === '') return catalog`)
  to reproduce the previous reset-to-baseline behavior ([#716](https://github.com/brianvoe/slim-select/pull/716))

## [4.3.0]

### Added

- `contentWidth: 'auto'` keeps the dropdown at least as wide as the select, but lets it grow to fit longer options
  instead of wrapping them ([#713](https://github.com/brianvoe/slim-select/pull/713))

## [4.2.4]

### Fixed

- Search is no longer auto-focused by default below 768px viewport width (same breakpoint as `modal: 'mobile'`); set
  `focusSearch: true` to keep the old mobile behavior ([#712](https://github.com/brianvoe/slim-select/issues/712))

- Dropdowns opened above the select now stay attached after search changes the list height
  ([#711](https://github.com/brianvoe/slim-select/issues/711))

## [4.2.3]

### Fixed

- Native `change` after `select.value = …` now updates SlimSelect when options have no `id`
  ([#710](https://github.com/brianvoe/slim-select/issues/710))

## [4.2.2]

### Fixed

- Toggling native `<option hidden>` off after hiding now shows the option again
  ([#709](https://github.com/brianvoe/slim-select/issues/709))
- Relative dropdown panels (`contentPosition: 'relative'`, including `alwaysOpen`) no longer overlay sticky page headers

## [4.2.1]

### Fixed

- Native `<option hidden>` is now preserved and respected when SlimSelect rebuilds options
  ([#709](https://github.com/brianvoe/slim-select/issues/709))

## [4.2.0]

### Added

- Global multi-select `settings.selectAll` — places a Select All checkbox in the search row; also enabled with
  `data-selectall="true"` on the `<select>` ([#707](https://github.com/brianvoe/slim-select/issues/707))
- `selectAllText` and `unselectAllText` settings to customize Select All / Unselect All labels (global and optgroup)
- Global Select All stays in the search row when `showSearch` is `false`

### Changed

- Select All checkbox restyled with shared CSS variables (`--ss-primary-color`, `--ss-border-color`) and the existing
  `ss-valueIn` animation for a consistent look across search and optgroup controls

## [4.1.0]

### Added

- Multi-select: with search focused and empty, Left/Right highlight selected values and Backspace/Delete removes them
  ([#705](https://github.com/brianvoe/slim-select/issues/705))

## [4.0.7]

### Fixed

- Native `<select>` `change` no longer fires on every keystroke during API `events.search` when the selection is
  unchanged ([#696](https://github.com/brianvoe/slim-select/issues/696))
- API `events.search` no longer writes result pages into the native `<select>`; search hits stay in the dropdown UI and
  native options update on selection or catalog restore

## [4.0.6]

### Fixed

- API `events.search` no longer stays stuck on `Searching...` when results match the current option list
  ([#695](https://github.com/brianvoe/slim-select/issues/695))

## [4.0.5]

### Fixed

- Native `<select>` CSS classes are copied to both `.ss-main` and `.ss-content` again
  ([#694](https://github.com/brianvoe/slim-select/issues/694)). 4.0.2 limited inheritance to `.ss-main` only to protect
  the dropdown from hide/layout utility classes; that was a breaking styling change and is reverted. Prefer hiding the
  native select with SlimSelect (do not put `hidden` / `d-none` / similar utilities on the `<select>` if those rules
  would also apply to the open panel).

## [4.0.4] - 2026-07-06

### Added

- `beforeClose` now receives a `CloseInfo` object (`source`, `selectionChanged`, and optional `option`) describing why
  the dropdown is closing
- `beforeClose` can return `false` to cancel a close (same pattern as `beforeChange`)
- Exported `CloseInfo` and `CloseSource` types from the main package entry

### Changed

- `beforeClose` runs before any close DOM changes (previously fired after the panel had already started closing)
- Single-select re-clicking the already selected option closes the dropdown when `closeOnSelect` is true (native
  `<select>` behavior) ([#692](https://github.com/brianvoe/slim-select/issues/692))

## [4.0.3] - 2026-07-05

### Fixed

- Modal close button no longer persists in the dropdown after closing modal view — reopening in non-modal mode no longer
  leaves a stray close button in the options list ([#691](https://github.com/brianvoe/slim-select/issues/691))

### Changed

- Documentation site header refactor and navigation menu example updates

## [4.0.2] - 2026-06-30

### Added

- Documentation **Navigation menu** usage example — custom trigger button with SlimSelect dropdown panel (`alwaysOpen`,
  `contentLocation`, CSS variables)
- Site header **Docs** and **Frameworks** menus powered by SlimSelect
- Docs in-page hash navigation (section links, direct URL visits, smooth scroll)
- `destroyOrphanedSlimSelects()` helper — cleans up SlimSelect DOM left on `document.body` after SPA route changes

### Changed

- `contentWidth` applies when `contentPosition` is `'relative'` (e.g. inline nav menus)
- Navigation menu docs and site header styled via CSS variables instead of heavy `.ss-content` overrides

### Fixed

- Native `<select>` `change` event fires again on UI-only selection updates
  ([#689](https://github.com/brianvoe/slim-select/issues/689))
- Dropdown no longer shifts horizontally at a hardcoded viewport threshold; overflow correction runs synchronously when
  width is known, eliminating edge jitter ([#688](https://github.com/brianvoe/slim-select/issues/688))
- Search input preserves spaces while typing so multi-word queries (e.g. first and last name) work
  ([#690](https://github.com/brianvoe/slim-select/issues/690))
- `destroy()` removes leftover main/content/modal nodes for the instance (including panels appended to `document.body`)
- jsDelivr download stats fetch on the usage page (correct API endpoint)

## [4.0.1] - 2026-06-29

### Fixed

- Vue `data` prop deep-clones nested option fields (`data`, etc.) so parent object mutations no longer leak into the
  SlimSelect store via shared references

## [4.0.0] - 2026-06-26

### Added

- `modal` setting (`'off'` | `'on'` | `'mobile'`, default `'mobile'`) — opens the option panel as a centered modal with
  backdrop on small viewports or always when set to `'on'`
- Modal UI: semi-transparent backdrop, centered 400px card, close button, Escape and backdrop dismiss, body scroll lock
  while open, and `--ss-modal-z-index` for stacking above page chrome
- `shouldUseModalView()` helper for resolving modal vs dropdown mode (including the 768px mobile breakpoint)
- Settings documentation page for modal and live modal demos on the home page
- Internal `SyncCoordinator` for batched native/API/UI update routing
- `Lifecycle` scheduler for open/close timing with `transitionend` fallback
- JS animation helpers (`animations.ts`) replacing hardcoded animation delays
- Playwright smoke tests for open/close and native mutation sync
- Expanded Playwright E2E suite (selection, search, keyboard, sync API, accessibility)
- Playwright E2E tests for API search, error recovery, hideSelected, and addable
- Characterization tests for sync engine and lifecycle races
- Integration tests for API search error recovery, hideSelected, and addable + catalog
- `prefers-reduced-motion` support for value removal and content panel transitions

### Changed

- `events.search` second argument is typed as selected options (`Option[]`); optional third argument passes the catalog
  baseline (`getCatalogData()`)
- Documentation updated for `events.search` callback parameters (`searchValue`, `selected`, `catalog`)
- Mutation classification extracted to `mutations.ts`
- Global window/document listeners extracted to `events.ts`
- Selection-only updates use lightweight native `setSelectedByValue` instead of full native `<select>` rebuilds
- Selection-only updates sync existing dropdown option nodes instead of rebuilding the full option list
- Local search filters existing option nodes in place instead of rebuilding the list on each keystroke
- API search results are temporary — clearing search restores the catalog baseline while preserving selection
- Reopening with `keepSearch` re-runs the active search query
- API search merges preserve selection without duplicating options that match by id or value
- Search input is trimmed; whitespace-only input clears search and restores the catalog
- Structure sync skip checks use field-wise data comparison instead of JSON.stringify
- Moved `dataStructureEqual` and `selectedIdsEqual` into `helpers.ts`
- Replaced dropdown position polling (`setInterval`) with `ResizeObserver` for absolute content
- Option rows use `content-visibility: auto` to reduce layout cost for long lists
- `store.filter()` supports read-only views without cloning; hot paths use live store references
- Vue component requires the `data` prop; slot content for `<option>` children is no longer supported. Slot-based
  options caused Vue to patch the native `<select>` on re-renders, which re-triggered Slim Select's mutation observer
  and structure sync — risking redundant work and v-model feedback loops. Pass options via `:data` instead (same shape
  as core SlimSelect).
- Modal option panel uses `--ss-modal-height` (default `85vh`) and `--ss-modal-width` (default `min(90vw, 400px)`)
  instead of the dropdown `--ss-content-height` cap
- Modal dialog shows associated label text (or `aria-label`) as a header above the option list; override with
  `settings.modalTitle`
- Optgroup select-all label is always "Select All" or "Unselect All" when every option in the group is selected;
  `selectAllText` and `data-selectalltext` are no longer supported
- Style showcase and customize demos use long multi-select lists to preview scrollbar styling; Show CSS output groups
  variables in the same order as `slimselect.scss`
- Min/max settings documentation uses survey, tag, and scheduling demos with clearer behavior notes

### Fixed

- `Option.data` is now a plain object when options are read from HTML `data-*` attributes, instead of a live
  `DOMStringMap` that stringified as `[object DOMStringMap]`
- Single-select value text no longer ellipsizes prematurely — `.ss-values` now fills space before the arrow and dropped
  the extra `max-width` offset meant for controls outside that container
- Multi-select `minSelected` hides value remove buttons and clear-all at the minimum; clear-all with `allowDeselect`
  reduces to `minSelected` instead of clearing every selection
- Removed Vue `updated()` hook; v-model sync is handled by the `modelValue` watcher and initial `mounted` sync only
- Vue `data` watcher skips `setData` when the prop structure is unchanged (field-wise compare), avoiding thrash when
  parents recreate arrays each render
- Vue `data` watcher re-applies `modelValue` after `setData` so selection is preserved when options are replaced
- React component requires the `data` prop; `<option>` children are no longer supported. Child elements re-rendered the
  native `<select>` and re-triggered structure sync via the mutation observer — pass options via `data` instead (same
  shape as core SlimSelect).
- React `data` effect skips `setData` when the prop structure is unchanged and re-applies `value` after updates
- React wrapper keeps `onChange` and `events` callbacks fresh via refs so parent re-renders do not call stale handlers
- Native option+selection mutations coalesce into a single structure sync
- Animation timing reads from `--ss-animation-timing` so lifecycle waits stay aligned with CSS
- Value chip removal uses CSS animation only (`.ss-value-out`)
- Open/close waits for content panel opacity and transform transitions, with cleanup on cancel
- `--ss-search-height` and `--ss-option-height` default to `var(--ss-main-height)` so customizing main height keeps
  search and options aligned
- Main bar, search input, options, and optgroup labels share horizontal alignment via `--ss-spacing-s` /
  `--ss-spacing-l` (no extra padding variables)
- Main bar uses horizontal-only padding with vertical centering so single and multiple selects honor `--ss-main-height`
  consistently (including placeholders)
- Options and optgroup labels use `min-height` with vertical centering instead of vertical padding for height control
- Modal mode is skipped when `alwaysOpen` is true (inline always-open panels stay non-modal)
- Documentation variables page and site nav menu updated for the tighter height and spacing behavior
- Closable optgroups behave as an accordion — opening one closes any other open closable optgroup, including groups
  expanded because they contain a selected option

### Fixed

- Multi-select placeholder no longer exceeds a customized `--ss-main-height` while single select respects it
- Collapsed closable optgroups no longer reserve blank row height when options are hidden
- Modal overlay z-index and close button styling so the backdrop sits above fixed headers and the dismiss control is
  visible
- Adding an option during API search updates the catalog baseline instead of replacing it with search overlay data
- Fixed stale lifecycle callbacks overwriting `isOpen` after `closeOnSelect`
- Fixed Playwright E2E webServer health check failing on `/e2e/index.html` redirect

## [3.6.1] - 2026-06-12

### Fixed

- Fixed `aria-hidden` accessibility issue on the native select element
- Replaced deprecated CSS `clip` usage with `clip-path`

### Changed

- Updated required field documentation examples to use placeholders for certain values

## [3.6.0] - 2026-06-04

### Changed

- Added live region announcements for search results

## [3.5.0] - 2026-06-03

### Added

- Added `multiString` setting to display multi-select values as a comma-separated string instead of individual tags

### Changed

- Improved ARIA attributes and screen reader support

## [3.4.3] - 2026-02-25

### Fixed

- Fixed Shift+click range selection ignoring the active search filter

## [3.4.2] - 2026-02-24

### Changed

- Minor search behavior and documentation updates

## [3.4.1] - 2026-02-13

### Fixed

- Fixed dropdown content overflowing the window width

## [3.4.0] - 2026-02-07

### Added

- Added `contentWidth` setting to set a dropdown width independent of the main select element
- Added positioning tests for dropdown content placement

### Changed

- Improved dropdown content positioning logic
- Updated documentation for CSS class usage

## [3.3.0] - 2025-12-11

### Added

- Added support for space-separated values in the `classes` setting

### Changed

- Made label click handling more flexible
- Removed scroll offset that caused incorrect dropdown positioning
- Refactored content direction logic to reduce duplication
- Replaced Shiki with Highlight.js for documentation syntax highlighting

### Fixed

- Fixed open/close event and animation race conditions
- Fixed content positioning when `contentLocation` is not the document body or has a non-relative position
- Fixed search input border styling when dropdown opens above the select
- Fixed interactivity issues with dynamically updated options
- Fixed documentation before/after open-close state race conditions

## [3.2.0] - 2025-11-19

### Added

- Added `keepSearch` setting to preserve the search value when the dropdown closes

### Changed

- Options added or changed after initial render are now handled correctly
- Prevented page scroll when focusing the search input
- Corrected content class removal timeout to match CSS animation duration
- Prevented default click behavior on child elements inside select labels

## [3.1.4] - 2025-11-19

### Added

- Added label click tests

### Changed

- Label click now toggles the dropdown open and closed
- Label click handler only fires when the label itself is clicked
- Improved `contentLocation` documentation

## [3.1.3] - 2025-11-18

### Fixed

- Fixed scrollbar issues on initial render by positioning content off-screen until opened

## [3.1.2] - 2025-11-15

### Changed

- Dependency and package updates

## [3.1.1] - 2025-11-15

### Added

- Added label interaction tests
- Added race condition tests for rapid value changes
- Added invalid value handling examples in documentation

### Changed

- Vue component now handles values not present in the dropdown options
- Vue component value handling aligned more closely with native Vue select behavior
- Updated React usage documentation and examples

## [3.1.0] - 2025-11-02

### Added

- Added label click support to open and interact with Slim Select via associated `<label>` elements

## [3.0.6] - 2025-10-25

### Added

- Added styles documentation section
- Added mandatory option deselection tests

### Changed

- Mandatory options can no longer be deselected
- Improved no-results search styling
- Animated optgroup option reveal
- Moved CSS classes and styles documentation into a dedicated styles section
- Empty search now returns all available options
- Minor CSS visual improvements

### Fixed

- Fixed hover styling on disabled options
- Fixed search value not resetting on dropdown close

## [3.0.5] - 2025-10-24

### Changed

- Exported additional render fields required by TypeScript consumers

## [3.0.4] - 2025-10-24

### Changed

- Replaced Highlight.js with Shiki for documentation syntax highlighting
- Improved documentation descriptions across multiple sections
- Fixed export declaration issues

## [3.0.3] - 2025-10-22

### Fixed

- Fixed directional CSS class animation on open/close

## [3.0.2] - 2025-10-22

### Added

- Added standalone `example.html` demo file
- Added dedicated UMD export entry point

### Changed

- Split library build into multiple output files (ES, CJS, UMD, IIFE)

## [3.0.1] - 2025-10-22

### Added

- Added IIFE, minified, and source map build outputs
- Added Terser for production minification
- Updated package exports and unpkg import paths

### Changed

- Updated installation documentation

## [3.0.0] - 2025-10-21

Version 3 is a major rewrite of Slim Select with a TypeScript codebase, modern build tooling, first-class framework
support, and significantly improved accessibility.

### Added

- Complete TypeScript rewrite with exported types
- Official Vue 3 component (`slim-select/vue`)
- Official React component (`slim-select/react`)
- Required attribute support for HTML5 form validation
- Cmd/Ctrl+click and Shift+click range selection for multi-select
- Keyboard support for removing selected options
- Form native reset support (restores `defaultSelected` options)
- SCSS import path (`slim-select/scss`)
- CSS import path (`slim-select/styles`)
- WCAG 2.1 Level AA ARIA accessibility support
- `maxValuesShown` deselection behavior with tests
- Status color and reusable message CSS classes

### Changed

- Build system migrated from Rollup to Vite
- Test framework migrated from Jest to Vitest
- Search refactored to operate on option objects
- Vue component moved to dedicated subfolder with separate exports
- Package converted to ESM (`"type": "module"`)
- Native select element hidden visually but kept in DOM for form/required support
- DOM option updates use `createDocumentFragment` for better performance
- Improved text overflow and ellipsis handling for long option text
- Simplified TypeScript type exports

### Fixed

- Fixed undefined `main.id` in `updateAriaAttributes` ([#592](https://github.com/brianvoe/slim-select/issues/592))
- Fixed form reset not restoring default selected options ([#627](https://github.com/brianvoe/slim-select/issues/627))
- Fixed Enter key behavior in search and addable select modes
- Fixed highlight and open animation timing
