# Independent packed consumer

This fixture checks the archive rather than the adapter source or development
graph. It uses old/new parsers, the current selector consumer and the actual
sitemap discovery function. It makes no application or provider requests.
`npm run test:consumer` automates the following procedure with bounded child
processes, a complete fixture dependency audit and cleanup of its owned directory.

1. Build and validate the package, then run `npm pack --ignore-scripts`.
2. Copy these fixture files into an empty temporary directory. Copy the archive
   there as `adapter.tgz` and rename `package.template.json` to `package.json`.
3. Run `npm install --ignore-scripts --no-audit --no-fund`, then
   `npm audit --audit-level=low` and
   `node --test consumer.test.mjs`.
4. Use the package's installed TypeScript compiler with `--noEmit --strict
   --module nodenext --target es2022 consumer.mts` to check the archive's types
   against the selector's older DOM nodes.
5. Delete only that owned temporary directory when finished.

The `$domutils` override refers to the fixture's archive, while the adapter's
distinct `domutils-upstream` dependency remains the patched external engine.
This is qualification only, never a production file dependency or permission
to publish locally. Re-run against the sealed pipeline artifact before release.
