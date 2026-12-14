# Contributing to vibe-repo-test-5

This guide covers setting up the repository, running its checks and tests, and submitting a change.

## Set up the repository

Clone the repository and install the dependencies from its root:

    git clone https://github.com/ProdAg/alchemy-test-5 vibe-repo-test-5
    cd vibe-repo-test-5
    yarn install

Installing also runs the `postinstall` script, which builds some of the packages.

Then build the packages:

    yarn build

## Repository layout

The repository is a workspace with its packages under `packages/`. These include:

- `packages/core`: the main component package
- `packages/components/`: folders for the component sub-packages
- `packages/base`: base components
- `packages/style`: CSS foundations
- `packages/icons`: the icon library
- `packages/hooks`: React hooks
- `packages/shared`: shared utilities
- `packages/docs`: documentation
- `packages/testkit`: end-to-end testing toolkit

The `scripts/` folder is at the repository root, next to `packages/`.

## Scripts

Run these from the repository root:

| Command | What it does |
| --- | --- |
| `yarn build` | Runs the `build` script of the packages |
| `yarn build:package` | Runs `scripts/build-dependencies.sh` |
| `yarn lint` | Runs the `lint` script of the packages |
| `yarn test` | Runs the `test` script of the packages |
| `yarn storybook` | Runs the `storybook` script of the packages in parallel |

### Scripts for a single package

Packages have their own scripts in their `package.json`. Run them from the package's folder. For example, in `packages/core`:

    cd packages/core
    yarn test
    yarn lint
    yarn stylelint

`packages/core` also has these scripts:

- `test:watch`, `test:update` and `test:coverage` for tests
- `lint:fix` and `stylelint:fix` to run the fixing variants of the linters

## Make a change

1. Create a branch for your change:

        git checkout -b my-change

2. Make the change in the relevant folder under `packages/`.
3. From the repository root, build, lint and test:

        yarn build
        yarn lint
        yarn test

4. Commit your work, push the branch and open a pull request.
