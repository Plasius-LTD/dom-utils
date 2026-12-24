# ADR 0001: Delegate patched DOM algorithms and restore legacy predicates

Status: Accepted, 2026-12-24.

Existing selector packages call six deprecated DOM predicates absent from the
patched utility major. Provide a small public adapter that re-exports the patched
engine and maintained predicates. Do not reproduce the old algorithms, change
consumer-owned nodes, or claim complete historical API compatibility.

Use an internal npm alias distinct from the public override key to prevent
recursive resolution. Qualify actual old/new AST and selector/sitemap consumers
on Node24, plus packed CJS/ESM/types. This permits a maintained public dependency
repair without embedding a generic shim in a private application. Release and
consumer security qualification remain mandatory and separate.
