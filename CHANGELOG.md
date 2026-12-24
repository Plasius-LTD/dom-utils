# Changelog

## [Unreleased]

- Isolate real consumer conformance from the SDK dependency graph, retain its
  complete runtime SBOM, and audit the independent archive fixture before use.

- Add a Node24 compatibility bridge delegating to patched upstream DOM utility
  algorithms and restoring six legacy DOM predicates through maintained helpers.
