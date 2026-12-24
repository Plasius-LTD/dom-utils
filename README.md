# @plasius/dom-utils

Node 24+ compatibility bridge for the patched `domutils` 4.1.0 engine and six
legacy DOM predicates used by existing selector consumers. Not yet released.

Delegate algorithms to upstream `domutils` and predicates to `domhandler`:
`isTag`, `isCDATA`, `isText`, `isComment`, `isDocument`, and `hasChildren`.
No vulnerable v3 algorithms are copied or backported. This does not claim full
v3 or pre-Node-24 compatibility. Applications must qualify their actual selector,
parser, serializer and mutation consumers before changing dependency resolution.

Public package and alias usage will be documented with the qualified artifact.
Do not adopt a candidate/private shim or an unverified registry version.
Publication uses main `cd.yml`, the production environment and npm Trusted
Publishing only; there is no local publication or stored-token fallback.

The package has no I/O, telemetry, authority, global prototype mutation, DOM
replacement, renderer, website or application coupling. Hosts retain input
limits, parser choice and product rollout/admission. Keep untrusted document
size/depth and processing deadlines bounded in the consuming service.

See [design](docs/design/dom-compatibility.md), [ADR](docs/adrs/0001-dom-compatibility.md),
and [TDR](docs/tdrs/0001-node24-and-alias-boundary.md). Apache-2.0 adapter;
upstream dependencies retain their own licenses. See LICENSE and legal/.
