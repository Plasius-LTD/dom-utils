# Patched DOM utility compatibility

The patched utility engine removes deprecated predicates still called by
current selector consumers. Keep the patched algorithms and add only the six
predicate exports through maintained `domhandler` helpers. Preserve node identity
and caller-owned trees. No local algorithm clone, global mutation or I/O.

Use a distinct `domutils-upstream` npm alias internally, so a host overriding
`domutils` to this package cannot resolve the adapter back to itself. Support
Node24+ and dual ESM/CJS/types. Generic APIs only; no application identifiers.

Tests precede implementation: predicates over older/newer parser ASTs; real
selector/find/filter/traversal/serialization/mutation paths; sitemap discovery
and nofollow; independent new-parser consumer; public packed ESM/CJS/types.
Qualify the alias in a disposable install, not just a re-export descriptor.
Retain all existing privacy, dependency, release and >=80% coverage gates.
Every runtime source must appear in combined LCOV. Copy Schema runtime/tooling
and legal/governance baseline; adapt only package-specific build/inventory/docs.

Only reviewed main/production CD publishes. An unavailable trusted publisher
or first-registration policy is a release blocker, never a reason to use local
publication, stored npm credentials or a private production fallback. Consumers
adopt only a verified registry release and their own rollout/access controls.
