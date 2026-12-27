# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Versions are aligned with
[AppDimens Dynamic for Android](https://github.com/bodenberg/appdimens-dynamic).

## Latest — in production (`main`)

### Security
- Very long hostile text can no longer freeze the app: long digit runs in `DimenStyleSheet` values and strategy JSON with an unclosed string took
  seconds, growing with the square of the size. They are now linear, with the same results.
- Development tools updated to patched versions (cross-spawn, node-forge, ws, semver, terser, typescript-eslint 8). The package itself has no dependencies.

### Added
- **Custom scaling strategies (`appdimens-react-native/custom`)**, a port of Android `appdimens-dynamic-custom`.
  - **Config format:** the same JSON as every AppDimens platform. It covers reference frame, axis, curves (linear, power, logarithmic, interpolated, constant, breakpoints, free-form text `expression`, function), a per-value text `formula`, factor/value bounds, aspect ratio, font-scale policy, and rules per device class / screen range / orientation / multi-window.
  - **Simplest form — write the math:** typed one-liners whose scope has the same names as the text language, so the editor autocompletes them (`ScreenScope` / `FormulaScope`: `base sw width height ratio aspectRatio`, boolean flags `tablet tv landscape…`, `pow clamp min max lerp…`): `customScaleStrategy(({width, clamp}) => clamp(width / 360, 0.85, 1.8))` (factor, once per window, auto id `scale#<n>`) and `scalingFormula(({base, sw, pow}) => base * pow(sw / 360, 0.8))` (final value). As text for JSON / remote config: `scalingFormula('…')` (shared per text; `{id}` registers it) and `cdp(16, 'base * …')` (any string strategy that is not an id is a formula, also in `useCustomStrategy` / `cdpWith`). Formulas shaped `base * (…)` are screen-only: one multiply per value, bit-identical to evaluating them per value.
  - **Composition:** `extends` built-ins and presets.
  - **APIs:** `defineCustomStrategy`, `loadCustomStrategies`, `cdp` / `csp` / `cdpPx` / `cspPx`, `CustomStrategyProvider` / `useCustomStrategy`, `setDefaultCustomStrategy`, and opt-in `(16).cdp` / `(16).cdpWith(brand)` via `/custom/number`.
  - **Device class** comes from UI mode, `Platform.isTV`, desktop platforms and size, and can be overridden.
  - **Tests:** a cross-platform parity fixture.
- **`smallestWidth` in the metrics input** (`DimenCache.setMetricsOverride`, `AppDimensProvider`, `DimenMetrics`): the smallest width when it is not the
  shorter side of the window, as reported by Android. React Native does not expose it, so it stays optional and nothing changes without it.
  With it the library passes every shared [conformance case](https://github.com/bodenberg/appdimens/tree/main/conformance), 15,347 of 15,347.
- **Vega OS (Fire TV):** TV mode is also read from `Platform.constants.uiMode`, and a new guide covers [Fire OS and Vega OS](docs/FIRE-OS-AND-VEGA.md).
- **Example app:** `example/` is now a complete Expo app for Android, iOS and the web, with every strategy, conditions, text and font size,
  custom strategies, resize and physical units, on a window you choose.

### Fixed
- **Custom strategies:** formulas and JSON documents nested without end are refused with the normal error (more than 64 levels, or 300 operators in a formula). They threw `RangeError: Maximum call stack size exceeded`.

## [3.2.0] - 2026-10-12

Complete rewrite as a port of **AppDimens Dynamic 3.2.0** (Android). The 2.x API
(`balanced`, `fx`, `dy`, `AppDimensBuilder`, …) is removed.

### Added
- Core engine: immutable `DimenMetrics` window snapshot with a lazily filled factor table,
  event-driven `DimenCache` watcher (`Dimensions` + `AppState`), UI-mode / multi-window /
  metrics overrides.
- Scaled strategy in the main entry with the Android names: `sdp`, `hdp`, `wdp`, `ssp`, `hsp`,
  `wsp`, `sem`, `hem`, `wem`, suffixes `a`, `i`, `ia`, inverters `Ph`/`Lh`/`Pw`/`Lw`, `Px`
  variants (264 kernels per strategy).
- 11 strategy sub-paths mirroring the satellites: `percent`, `power`, `fluid`, `auto`,
  `diagonal`, `fill`, `fit`, `interpolated`, `logarithmic`, `perimeter`, `density`.
- Conditional facilitators `*Rotate`, `*Mode`, `*Qualifier`, `*Screen` with `Px`, `Plain`,
  `PlainPx` variants, and logic-only `plainRotate/Mode/Qualifier/Screen`.
- Builders `scaledDp` / `scaledSp` and one pair per strategy with every Android `screen(...)`
  overload and priority rule.
- `toDynamic<Strategy>{Dp,Px,Sp,SpPx}` escape hatches (positional Android order or options).
- Percent literal helpers `spaceW`, `spaceH`, `spaceSw`, `space(...)` and Sp/Px variants.
- Resize module: `ResizeRange`, `ResizeBound`, `DimenResize`, `AutoResizeText`,
  `useAutoResizeTextSp`, `useAutoResize{Square,Width,Height}Size[Percent]`.
- Physical units module: `mm`, `cm`, `inch`, `DimenPhysicalUnits`.
- React integration: `useDimenMetrics`, `AppDimensProvider`, `useLocalDimenMetrics`,
  `createDimenStyles`, `DimenStyleSheet` (string tokens such as `'16sdp'`).
- Opt-in Kotlin-style Number extensions: `import 'appdimens-react-native/number'` → `(16).sdp`.
- Parity test-suite comparing every generated kernel with the Kotlin formulas on 7 window
  configurations, React tests, compiled-package smoke test (CJS + ESM), benchmark, CI and
  release workflows.
