# vibe-repo-test-5

vibe-repo-test-5 is a design system made up of user interface components, CSS foundations, icons and supporting tools. Its code is organised as a repository of several packages under `packages/`.

## What is in it

### Style foundations

The CSS foundations are in `packages/style`, and the icon library is in `packages/icons`.

### Components

The components include:

| Component | Purpose |
| --- | --- |
| Button | A clickable button in primary, secondary or tertiary style, with optional icons and loading and success states. |
| Clickable | Makes any element behave as an accessible button. |
| Dialog | Positions floating content next to a reference element and shows or hides it on chosen trigger events. |
| DialogContentContainer | The padded, rounded and shadowed box that holds the content of a popover or modal dialog. |
| Flex | A layout container that arranges its children with flexbox direction, alignment, wrapping and gap. |
| Icon | Displays an icon from an SVG component, an icon font name or an external source URL. |
| IconButton | A square button that shows only an icon, with a tooltip. |
| Loader | An animated circular spinner that shows something is loading. |
| Text | Displays body text in set sizes, weights and colours, with truncation and a tooltip when truncated. |
| Tooltip | Shows a small floating message, with optional title, icon and image, next to a reference element. |

### Packages

| Folder | Contents |
| --- | --- |
| `packages/core` | The main component library |
| `packages/components/` | Separate packages for individual components and component groups |
| `packages/base` | Base components |
| `packages/style` | CSS foundations |
| `packages/icons` | Icon library |
| `packages/hooks` | React hooks |
| `packages/shared` | Shared utilities |
| `packages/config` | Shared configuration |
| `packages/docs` | Documentation and Storybook preview |
| `packages/storybook-blocks` | Storybook components |
| `packages/testkit` | End-to-end testing toolkit |
| `packages/codemod` | Migration tool for the component library |
| `packages/mcp` | MCP server for working with the system |

## Get started

Clone the repository, then install and build from its root:

```bash
git clone https://github.com/ProdAg/alchemy-test-4 vibe-repo-test-5
cd vibe-repo-test-5
npm install
npm run build
