# accessible-react-components

A React component library built from the ground up to be accessible.

## Development

Requires Node.js 20.19 or newer.

```bash
yarn install
yarn build
yarn storybook
```

The component library source is in `src/`. Storybook stories live beside their
components. The Docusaurus site is in `docs/` and imports the separate
`showcase/` workspace rather than the core library directly. The showcase layer
is where examples can add styling and behavior to library components.

Run the documentation site with `yarn docs:dev` and build it with
`yarn docs:build`.
Before deploying the site, replace the example `url` in
`docs/docusaurus.config.ts` with the documentation site's public URL.

## Testing

Run the Jest test suite with `yarn test`. Use `yarn test:watch` while developing
or `yarn test:coverage` to generate coverage reports.

## License

This project is distributed under the MIT License with an additional
restriction on using the software or its substantial portions to train or
improve AI or machine-learning models. See `LICENSE` for the full terms.
