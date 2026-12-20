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
vp dev
```

## Testing

When you want to test your project and added your [Vitest](https://vitest.dev/) tests, run this command:

```sh
vp test
```

### Coverage Report

If you want to geneate coverage report with vitest, just run this command, will show you a table:

```sh
vp test --coverage
```

## Building

To create a production version of your app:

```sh
vp build
```

You can preview the production build with `vp preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
