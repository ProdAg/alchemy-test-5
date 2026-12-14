# vibe-repo-test-5 end-to-end testing toolkit

This package is the end-to-end testing toolkit of vibe-repo-test-5. It is part of the vibe-repo-test-5 repository, and its code is in `packages/testkit`.

## Get started

Clone the repository and install its dependencies from the repository root:

    git clone https://github.com/ProdAg/alchemy-test-5
    cd alchemy-test-5
    npm install

## Build

Run these from the repository root.

Build this package:

    npm run build --workspace packages/testkit

The package also has separate `build:cjs` and `build:esm` scripts:

    npm run build:cjs --workspace packages/testkit
    npm run build:esm --workspace packages/testkit

To run the repository's root `build` script instead:

    npm run build

## Test

Run the `test:all` script:

    npm run test:all --workspace packages/testkit

Run the `test:changed` script:

    npm run test:changed --workspace packages/testkit

## Other scripts

Run the `start-server` script:

    npm run start-server --workspace packages/testkit

Lint the package, using either the `lint` or the `lint:fix` script:

    npm run lint --workspace packages/testkit
    npm run lint:fix --workspace packages/testkit
