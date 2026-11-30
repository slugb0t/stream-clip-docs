# stream-clips documentation

The VitePress documentation site for [stream-clips](https://github.com/slugb0t/stream-clips).

Use Node 26 LTS (Node 24 is also supported) and pnpm 12.23.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to check links and generate `docs/.vitepress/dist`.
For a project subpath, set `DOCS_BASE=/stream-clip-docs/` before building.

Edit pages in `docs/` and the theme in `docs/.vitepress/theme/`.
The build workflow validates changes without publishing them.
The approved app tour and responsive guide screenshots use fictional sample data.
The homepage starts with a static image and offers an explicit animation control.
See `docs/maintainers/ui-review.md` for the capture and validation record.

[MIT License](LICENSE).
