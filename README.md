# VitePlus + SvelteKit Starter Template

Modern, fast and optimized development environment with VitePlus and SvelteKit. Includes oxfmt, oxlint, vitest, and vite—an all-in-one template you'll probably need for every project.

[pnpm](https://pnpm.io/) is recommended as package manager.
Install Vite+ CLI first. See <https://viteplus.dev/guide/#install-vp> for more information.

## Using the template

```sh
# create a new project
vp create github:ErenayDev/viteplus-svelte
```

## Developing

Once you've created a project and installed dependencies with `vp install`, start a development server:

```sh
vpr dev
```

## Testing

When you want to test your project and added your [Vitest](https://vitest.dev/) tests, run this command:

```sh
vpr test
```

### Coverage Report

If you want to geneate coverage report with vitest, just run this command, will show you a table:

```sh
vpr test:coverage
```

### Vitest UI

Vitest UI is a visual interface for exploring your test results. You can use it interactively while tests run or as a static HTML report for reviewing completed runs.

```sh
vpr test:ui
```

More info: https://vitest.dev/guide/ui

### Benchmarking

Vitest lets you write benchmarks alongside your tests using the bench fixture from the [test context](https://vitest.dev/guide/test-context).

```sh
vpr test:bench
```

More info: https://vitest.dev/guide/benchmarking

## Building

To create a production version of your app:

```sh
vpr build
```

You can preview the production build with `vp preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
