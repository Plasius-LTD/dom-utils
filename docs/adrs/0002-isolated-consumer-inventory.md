# ADR 0002: Isolate real consumers and verify runtime dependency inventory

Status: Accepted, 2026-12-24.

Archive verification found that the root development consumer graph caused npm's
production-only inventory selection to omit a required predicate helper. Keep
the production library small and acyclic: no development self-reference or
parser/selector dependencies in its graph. Add a failing-first SBOM regression
requiring the maintained helper and patched upstream engine to remain identified.

Preserve old/new parser identity, all predicates, deep traversal, selector,
mutation/serialization, sitemap/nofollow and strict type assertions in a separate
installed-archive fixture. Audit that whole graph rather than hiding its risk
outside root scanning. Use bounded shell-free child processes, validated archive
metadata, redacted errors and owned temporary-directory cleanup. Test rejection
and cleanup paths as well as the real consumer path. Include the runner in
combined LCOV and retain all coverage/privacy/security/release gates.

Do not edit the shared CD inventory generator, fabricate SBOM entries or drop
consumer cases. Requalify the exact pipeline archive and inventory before any
registration or publication. The runtime API and delegated algorithms are unchanged.
