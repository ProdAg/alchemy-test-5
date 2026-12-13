# Storybook components

A collection of Storybook components for vibe-repo-test-5. This package is part of the vibe-repo-test-5 repository, and its code is in `packages/storybook-blocks`.

## Get started

Clone the repository, then install dependencies from the repository root:

    git clone https://github.com/ProdAg/alchemy-test-4
    cd alchemy-test-4
    npm install

The root `postinstall` script runs after installation and builds several packages, including this one.

## Build

Run these commands from the repository root.

To build this package:

    npm run build --workspace packages/storybook-blocks

## Test

To run the tests:

    npm run test --workspace packages/storybook-blocks

To run the `test:update` script:

    npm run test:update --workspace packages/storybook-blocks

## Lint and format

    npm run lint --workspace packages/storybook-blocks
    npm run lint:fix --workspace packages/storybook-blocks
    npm run prettier:fix --workspace packages/storybook-blocks
