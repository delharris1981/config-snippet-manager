# Config Snippet Manager

A WordPress Gutenberg block that displays syntax-highlighted configuration snippets with copy, download, collapse, and OS-toggle features.

## Features

- **Syntax highlighting** via bundled Prism.js (no CDN dependency)
- **Copy to clipboard** — one-click copy with visual confirmation
- **Download** — saves the snippet as a file with the correct extension
- **Collapsible view** — configurable line threshold with smooth expand/collapse animation
- **Toggle comments** — show or hide comment lines (`#` and `;` prefixes) on demand
- **Linux / Windows path toggle** — swap common `/etc/`, `/usr/`, etc. paths to their `C:\` equivalents with a single button
- **Self-hosted fonts** — DM Sans (UI), Inter (labels), JetBrains Mono (code); no Google CDN requests
- **No build step required** — block editor written in plain JS against the `wp-*` script dependencies
- **No-JS fallback** — full code is always visible in the DOM; JS enhances progressively

## Supported Languages

| Label | Prism Grammar | Download extension |
|---|---|---|
| Bash / Shell | `bash` | `.sh` |
| YAML | `yaml` | `.yml` |
| Conf (nginx) | `nginx` | `.conf` |
| INI | `ini` | `.ini` |
| Dockerfile | `docker` | `.dockerfile` |
| TOML | `toml` | `.toml` |
| JSON | `json` | `.json` |
| Plain Text | `plaintext` | `.txt` |

## Requirements

- WordPress 6.9 or later
- PHP 8.3 or later

## Installation

1. Upload the `config-snippet-manager` folder to `/wp-content/plugins/`.
2. Activate the plugin through **Plugins > Installed Plugins** in the WordPress admin.
3. In the block editor, search for **Config Snippet** and insert the block.

## Block Settings (Inspector Controls)

| Setting | Default | Description |
|---|---|---|
| Language | `bash` | Syntax grammar and download file extension |
| Label | *(empty)* | Optional filename label shown in the block header |
| Collapse after (lines) | `15` | Number of visible lines before the "Show more" button appears |
| Show OS toggle | `false` | Adds a Linux/Windows path-swap button to the toolbar |

## File Structure

```
config-snippet-manager/
├── block.json                  # Block metadata (apiVersion 3)
├── config-snippet-manager.php  # Plugin bootstrap
├── includes/
│   └── Block.php               # Block registration
├── js/
│   ├── block.js                # Editor component (no build step)
│   └── frontend.js             # Frontend interactivity (collapse, copy, download, OS toggle)
├── assets/
│   └── prism.js                # Bundled Prism.js with 8 language grammars
├── css/
│   └── snippet.css             # Design-system styles and Prism token colours
└── fonts/
    ├── dm-sans-*.woff2
    ├── inter-*.woff2
    └── jetbrains-mono-*.woff2
```

## License

GPL-2.0-or-later — see [https://www.gnu.org/licenses/gpl-2.0.html](https://www.gnu.org/licenses/gpl-2.0.html)
