# vibe-repo-test-5: style

CSS foundations for vibe-repo-test-5.

This package is part of the vibe-repo-test-5 repository and lives in `packages/style`.

## Get started

Clone the repository, then install and build from the repository root:

    git clone https://github.com/ProdAg/alchemy-test-5 vibe-repo-test-5
    cd vibe-repo-test-5
    npm install
    npm run build

The root `build` script builds the packages in the repository. Installing also runs a `postinstall` script that builds some of them.

## Build this package

Run from the repository root:

    npm run build --workspace=packages/style

## Test this package

    npm run test --workspace=packages/style

The package also has a `test:without-build` script:

    npm run test:without-build --workspace=packages/style

## Other scripts

Run any of these from the repository root with `npm run <script> --workspace=packages/style`:

- `compile-styles`
- `copy-files`
- `css-minify`
- `generate-colors`
- `stylelint`
- `stylelint:fix`
- `fix-lint`
