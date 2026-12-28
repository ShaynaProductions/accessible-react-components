# accessible-react-components

A React component library built from the ground up to be accessible.

## Development

Requires Node.js 20.19 or newer.

```bash
yarn install
yarn build
yarn storybook
yarn storybook:showcase
```

The component library source is in `src/`. Storybook stories live beside their
components. The Docusaurus site is in `docs/` and imports the separate
`showcase/` workspace rather than the core library directly. The showcase layer
is where examples can add styling and behavior to library components. The
showcase Storybook uses its own configuration and runs on port 6008; build it
with `yarn build-storybook:showcase`.

Run the documentation site with `yarn docs:dev` and build it with
`yarn docs:build`. The build output is written to `docs/build`.

The `Deploy documentation` GitHub Actions workflow publishes the site to
GitHub Pages whenever changes are pushed to `main`. To activate it, open the
repository's **Settings → Pages**, set the build and deployment source to
**GitHub Actions**, and push to `main` (or run the workflow manually from the
**Actions** tab). The site will be available at
`https://shaynaproductions.github.io/accessible-react-components/`.

## Testing

Run lint checks with `yarn lint`. Run the Jest test suite with `yarn test`; use
`yarn test:watch` while developing or `yarn test:coverage` to generate coverage
reports.

## License

This project is distributed under the MIT License with an additional
restriction on using the software or its substantial portions to train or
improve AI or machine-learning models. See `LICENSE` for the full terms.
