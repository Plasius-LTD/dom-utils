# @plasius/dom-utils

Node 24+ compatibility bridge for the patched `domutils` 4.1.0 engine and six
legacy DOM predicates used by existing selector consumers. Verified registry
release: `@plasius/dom-utils@0.0.1`.

Delegate algorithms to upstream `domutils` and predicates to `domhandler`:
`isTag`, `isCDATA`, `isText`, `isComment`, `isDocument`, and `hasChildren`.
No vulnerable v3 algorithms are copied or backported. This does not claim full
v3 or pre-Node-24 compatibility. Applications must qualify their actual selector,
parser, serializer and mutation consumers before changing dependency resolution.

Import the public package or use its verified released version as the host's
`domutils` dependency override. Keep the adapter's
`domutils-upstream` alias unchanged. Do not adopt a candidate/private shim or an
unverified registry version. Real parser/selector consumers run in an independent
archive installation, keeping their development graph outside the SDK runtime
inventory.
Publication uses main `cd.yml`, the production environment and npm Trusted
Publishing only; there is no local publication or stored-token fallback.

The owner-approved first-registration exception staged only the verified
pipeline archive; it did not publish a usable library or approve the stage.
Its version is reserved, and the exact repository/workflow/production trusted
publisher is enrolled. See the [registration record](docs/adrs/0003-pipeline-archive-registration.md).
Only verified normal CD releases are supported.

Release `0.0.1` passed normal production CD, exact registry-byte verification,
fresh archive and registry-alias consumers, strict types, full fixture audit,
registry signatures and source/workflow provenance checks. The obsolete stage
was rejected and its absence verified. npm's `0.0.0-stage` marker remains;
`latest` selects `0.0.1`. Never consume the marker or reuse the reserved version.

The package has no I/O, telemetry, authority, global prototype mutation, DOM
replacement, renderer, website or application coupling. Hosts retain input
limits, parser choice and product rollout/admission. Keep untrusted document
size/depth and processing deadlines bounded in the consuming service.

For development, run `npm ci`, `npm run build`, `npm run typecheck`,
`npm run lint`, `npm run test:coverage`, `npm run pack:check` and `npm audit`.
`npm run test:consumer` runs the bounded independent archive/type/security checks.
Conformance covers older/newer ASTs, deep traversal, real selector/mutation/
serialization and sitemap/nofollow behavior, plus public ESM/CJS exports. The
[independent archive fixture](fixtures/consumer/README.md) checks a fresh install
and TypeScript use of older selector nodes against the packed declarations.

See [design](docs/design/dom-compatibility.md), [ADR](docs/adrs/0001-dom-compatibility.md),
and [TDR](docs/tdrs/0001-node24-and-alias-boundary.md). Apache-2.0 adapter;
upstream dependencies retain their own licenses. See LICENSE and legal/.
