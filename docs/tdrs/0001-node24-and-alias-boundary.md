# TDR 0001: Node24 and dependency alias boundary

Require Node24+ for synchronous CJS loading of the maintained ESM dependencies.
The `domutils-upstream` alias points at the patched upstream version; public
`domutils` overrides point only at the released adapter. Never override the
internal alias back to the adapter. Keep dependencies exact and auditable.

Use a separate archive installation for parser/selector conformance. Keeping
development consumers and self-references out of the SDK's dependency graph
preserves its runtime inventory. Verify the generated SBOM includes both the
patched engine and predicate helper. `pretypecheck` builds public declarations
before strict checks; validate from clean `dist` without changing shared CI order.

The adapter restores legacy predicates only. Downstream hosts qualify all other
major-version behavior they use, preserve document limits and cancellation at
their I/O boundary, and own remote product controls. This package has no network
jobs, retries, resource allocations requiring teardown, secrets or personal data.
