# xgb-cli

A CLI tool to download and initialize projects from GitHub templates.

## Installation

```bash
npm install -g xgb-cli
```

Or link it locally for development:

```bash
npm link
```

## Usage

### Initialize a new project

```bash
xgb-cli init
```

This will prompt you for:

- GitHub template (owner/repo format)

### Use with options

```bash
# Specify template
xgb-cli init -t owner/repo

# Examples
xgb-cli init -t xgb/react-components-menorepo-template
```

## Options

- `-t, --template <template>`: GitHub template in format `owner/repo` (default: `xgb/react-components-menorepo-template`)

## Features

- 🚀 Quick project initialization
- 📥 Download templates from GitHub
- 💬 Interactive prompts
- ✨ Clean and simple interface

## Development

Clone the repository and install dependencies:

```bash
git clone <your-repo-url>
cd xgb-cli
npm install
```

Link locally for testing:

```bash
npm link
```

## License

MIT
