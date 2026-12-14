# vibe-repo-test-5: core package

This package holds UI resources for application development in React.js. It is part of the vibe-repo-test-5 repository, and its code is in `packages/core`.

## Get started

Clone the repository, then install and build from its root:

~~~sh
git clone https://github.com/ProdAg/alchemy-test-5
cd alchemy-test-5
npm install
npm run build
~~~

The root `build` script runs the build across the packages in the repository.

## Build and test this package

Run these from the repository root:

~~~sh
npm run build --workspace=packages/core
npm run test --workspace=packages/core
~~~

Other scripts in this package run the same way:

| Script | Purpose |
| --- | --- |
| `test:watch` | Run tests in watch mode |
| `test:coverage` | Run tests with coverage |
| `test:update` | Run tests and update expected results |
| `lint` | Check the code |
| `lint:fix` | Check the code and fix problems |
| `stylelint` | Check the styles |
| `stylelint:fix` | Check the styles and fix problems |

## Storybook

The repository has a Storybook. To run it from the root:

~~~sh
npm run storybook
~~~
