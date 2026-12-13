# CLAUDE.md

Guidance for an AI assistant working in the vibe-repo-test-5 repository.

## Overview

vibe-repo-test-5 is a design system kept in one repository with several workspaces. The root package is private. The workspaces are `packages/*` and `packages/components/*`, and the root `build`, `lint`, `test` and `storybook` scripts run across packages.

## Layout

| Path | What it holds |
| --- | --- |
| `packages/core` | The main package of UI resources for application development |
| `packages/components/` | Separate packages for individual components and component groups |
| `packages/base` | Base components |
| `packages/style` | CSS foundations, including colour generation and style compilation |
| `packages/icons` | Icon library |
| `packages/hooks` | Hooks |
| `packages/shared` | Utilities shared between packages |
| `packages/config` | Shared configuration (private) |
| `packages/docs` | Documentation and stories (private) |
| `packages/storybook-blocks` | Components used by the stories |
| `packages/testkit` | End-to-end testing toolkit |
| `packages/codemod` | Migration tool for the component library |
| `packages/mcp` | MCP server for working with the design system |
| `scripts/` | Repository scripts |

## Get started

Clone the repository, then install and build from its root:

    git clone https://github.com/ProdAg/alchemy-test-4 vibe-repo-test-5
    cd vibe-repo-test-5
    npm install
    npm run build

The root `package.json` does not name a package manager. The repository contains a `yarn.lock` file, which `npm install` does not use to pin versions.

Installing runs a `postinstall` script that builds the packages in `packages/storybook-blocks`, `packages/shared`, `packages/icons` and `packages/hooks`.

## Scripts

### Root

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the packages |
| `npm run build:package` | Runs `scripts/build-dependencies.sh`; read the script before using it |
| `npm run test` | Runs the package tests |
| `npm run lint` | Runs the package linters |
| `npm run storybook` | Starts the stories in parallel, with streamed output |

### One package

Select a workspace by its folder:

    npm run test --workspace=packages/core
    npm run lint --workspace=packages/components/button

Not every package has every script, so check its `package.json` first. Some useful ones:

| Folder | Scripts |
| --- | --- |
| `packages/core` | `start`, `test:watch`, `test:update`, `test:coverage`, `lint:fix`, `stylelint`, `stylelint:fix`, `build:metadata`, `plop` |
| `packages/style` | `test`, `test:without-build`, `stylelint`, `stylelint:fix`, `fix-lint`, `generate-colors` |
| `packages/icons` | `validate-icons`, `generate-meta`, `generate-svg-index`, `generate-lazy-icons`, `build:react-icons`, `lint:fix` |
| `packages/docs` | `storybook`, `build-storybook` |
| `packages/testkit` | `test:all`, `test:changed`, `start-server`, `lint:fix` |
| `packages/mcp` | `test`, `start`, `build`, `debug` |

`packages/docs` also has a `deploy-storybook` script. Do not run it unless asked to.

## Components

Components include:

- **Button**: a clickable button in primary, secondary or tertiary style, with optional icons and loading and success states.
- **IconButton**: a square button that shows only an icon, with a tooltip.
- **Clickable**: makes any element behave as an accessible button.
- **Icon**: displays an icon from an SVG component, an icon font name or an external source URL.
- **Text**: body text in set sizes, weights and colours, with truncation and a tooltip when truncated.
- **Flex**: a layout container that arranges its children with flexbox direction, alignment, wrapping and gap.
- **Tooltip**: a small floating message, with optional title, icon and image, next to a reference element.
- **Dialog**: positions floating content next to a reference element and shows or hides it on chosen trigger events.
- **DialogContentContainer**: the padded, rounded and shadowed box that holds the content of a popover or modal dialog.
- **Loader**: an animated circular spinner that shows something is loading.

## What a change should include

- Make the change in the package that owns the code.
- Run `test` and `lint` for each package you changed, where the package has those scripts. For style changes in `packages/core` or `packages/style`, also run `stylelint`.
- Run `npm run build` to check that the packages still build together.
- Add or update tests for changed behaviour.
- Update the stories when a component's behaviour or appearance changes.
- Put a new separate component package under `packages/components/`.
- After changing icons, run `validate-icons` in `packages/icons`.
