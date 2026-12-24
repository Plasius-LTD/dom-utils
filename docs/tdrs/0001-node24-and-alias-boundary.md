# TDR 0001: Node24 and dependency alias boundary

Require Node24+ for synchronous CJS loading of the maintained ESM dependencies.
The `domutils-upstream` alias points at the patched upstream version; public
`domutils` overrides point only at the released adapter. Never override the
internal alias back to the adapter. Keep dependencies exact and auditable.

The development self-alias exercises the actual package exports. Typechecking
real parser declarations therefore requires built package declarations first;
`pretypecheck` builds them before the strict compiler check. Validate this from
a clean `dist`, preserving the shared CI order and all type checks.

The adapter restores legacy predicates only. Downstream hosts qualify all other
major-version behavior they use, preserve document limits and cancellation at
their I/O boundary, and own remote product controls. This package has no network
jobs, retries, resource allocations requiring teardown, secrets or personal data.
