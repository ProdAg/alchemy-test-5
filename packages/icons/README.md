# vibe-repo-test-5 icons

The icon library of vibe-repo-test-5. It is one package in this repository, and its code is in `packages/icons`.

## Get started

Clone the repository, then install dependencies from the repository root. The install step also runs the root `postinstall` script, which builds several packages, including this one.

    git clone https://github.com/ProdAg/alchemy-test-4
    cd alchemy-test-4
    npm install

## Build and test

Run these from the repository root.

Build this package:

    npm run build --workspace packages/icons

Test it:

    npm run test --workspace packages/icons

Lint it:

    npm run lint --workspace packages/icons

## Other scripts

The package also defines the scripts below. Run any of them the same way, with `npm run <script> --workspace packages/icons`.

- `plop`
- `build:react-icons`
- `clean`
- `lint:fix`
- `validate-icons`
- `generate-meta`
- `generate-svg-index`
- `generate-lazy-icons`
