# Changelog

All notable changes to Config Snippet Manager are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [1.0.3] - 2026-05-07

### Fixed

- Recalculate `scrollHeight` on expand so the animation reaches the correct full height after Prism highlights the code.
- Coordinate the comments toggle and OS-path toggle so switching between them does not corrupt the displayed code.
- iOS `Blob` / `URL.createObjectURL` timing: revoke the object URL after the download anchor click completes rather than immediately.
- CSS no-JS fallback: full code is always visible in the DOM; the collapse `max-height` is only applied once JS initialises the block.

---

## [1.0.2] - 2026-05-06

### Added

- Frontend JS with smooth `max-height` transition for expand/collapse animation.
- Expand button label swaps between "Show more ▼" and "Show less ▲" to reflect collapsed state.

### Fixed

- Removed outer `overflow: hidden` that was clipping drop-shadows and focus rings.
- Added focus style on the expand button for keyboard accessibility.
- Import missing font `@font-face` declarations that were absent from the initial CSS commit.

---

## [1.0.1] - 2026-05-05

### Added

- Design-system CSS with scoped custom properties (`--csm-*`) and Prism token colour overrides.
- Block editor component written in plain JS (no build step) using `wp-blocks`, `wp-block-editor`, `wp-components`, `wp-element`, and `wp-i18n` script dependencies.
- Bundled Prism.js with 8 language grammars: Bash, YAML, Nginx/Conf, INI, Dockerfile, TOML, JSON, and plain text.

### Fixed

- Pass `className` through `useBlockProps.save()` so block-level alignment classes are serialised to the saved markup.
- Strip trailing extension from the label attribute when constructing the download filename to avoid double extensions (e.g. `nginx.conf.conf`).
- Add newline separator between each Prism language component in the bundle to prevent source-map comments from being swallowed by the adjacent file.
- Remove dependency on a global PHP constant in `Block.php`; use `plugin_dir_path()` directly.
- Pin `block.json` `$schema` to the WordPress 6.9 schema URL.

---

## [1.0.0] - 2026-05-04

### Added

- Initial plugin scaffold: `block.json` (apiVersion 3), main PHP bootstrap, and `CSM_Block` registration class.
- Block attributes: `code`, `language`, `label`, `collapseHeight`, `showOsToggle`.
- Copy to clipboard, file download, collapsible code view, toggle comments, and Linux/Windows path-swap features.
- Self-hosted fonts: DM Sans, Inter, JetBrains Mono (latin + latin-ext subsets, no Google CDN).
