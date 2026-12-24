# ADR 0003: Register only the verified pipeline archive

Status: Accepted and release verified, 2026-12-24.

The owner explicitly approved a one-time owner-session staging registration of
the reviewed pipeline archive. This package-specific exception does not permit
a local usable release, stored publishing token, fabricated placeholder or
approval of the staged version. All usable releases remain owning-repository
main `cd.yml`, `production`, exact-source validation and npm Trusted Publishing.

Read-only pack [51636208708](https://github.com/Plasius-LTD/dom-utils/actions/runs/51636208708),
attempt 1, source `4a062b9e2d650d5163d490486f1e39d322f92cbd`, produced archive
17788681290. Reverified SHA256:
`3f329fc966dc61b5dfec3025ce1c25ff49aff34cee6b9d6ef44d8a6a9b032336`.
Its complete runtime inventory and exact installed archive passed independent
consumer, type and security qualification. The superseded archive from run
51631956283 is ineligible and must never be registered.

The actual verified archive was staged with scripts disabled, public access and
stage ID `c8f1ae78-7208-4b45-a596-e67136650b7d`. Reserve its `0.0.0` version in
the existing release-preparation contract. Do not promote or consume it. npm's
provider-generated registration marker is not a usable library release; verify
its actual state rather than assuming creation or removal.

Owner 2FA completed enrollment of GitHub `Plasius-LTD/dom-utils`, workflow
`cd.yml`, environment `production`, trust ID
`8f3c66f7-bc61-4d59-936a-34222270ebac`. The CLI requested `publish`; the registry's
successful creation response confirmed that exact repository/workflow/environment
and reported both `publish` and `stage publish` permissions. No other repository,
workflow or environment was admitted. CD retains only the approved normal
publication path; no automated staging or stage approval was added.

Release an unused version through the approved
pipeline, verify registry integrity/provenance and independent consumers, then
reject and verify removal of the obsolete stage with owner 2FA. Never unpublish
a usable release as cleanup. Record enrollment, release and marker dispositions
without weakening the shared policy or reintroducing credential fallback.

Tracking: [Task 1](https://github.com/Plasius-LTD/dom-utils/issues/1).
Provider references: [npm staging](https://docs.npmjs.com/staged-publishing/),
[trusted publishers](https://docs.npmjs.com/cli/commands/npm-trust/).

## Verified outcome

Approved prepare run 51666865684 generated release PR 5 and source
`6964387040c22ff11f2d1e20d67e1b6baf7a0321` / `0.0.1`; main CI 51666977143
passed. Publish run 51667233860 accepted OIDC publication, but failed its
unchanged 300-second availability gate while npm reported server-side processing.
No usable release was claimed or consumed during that hold. After registry
availability, normal idempotent CD [51668397159](https://github.com/Plasius-LTD/dom-utils/actions/runs/51668397159)
passed for the same exact source. The public GitHub release is finalized.

The registry archive matches both pipeline archives: SHA256
`67e84dcb7d40f56287ce9b7be193703fd6b9a5420f31c78f32015f5e7b320089`.
Its runtime inventory retains all five components and direct helper/engine edges.
Fresh archive and direct registry-alias installations each pass six real consumer
cases, strict older-DOM types and a complete zero-vulnerability fixture audit.
`npm audit signatures` verifies registry signatures and attestations. The signed
provenance subject matches the archive SHA512, approved source, owning repository,
main ref and `.github/workflows/cd.yml`.

Owner 2FA rejected stage `c8f1ae78-7208-4b45-a596-e67136650b7d`; the subsequent
package stage list is empty. Keep its version reservation. Anonymous metadata
still contains the provider-generated `0.0.0-stage` marker, with `latest` pointing
to `0.0.1`. The marker was not consumed, approved as a library, or unpublished;
do not claim it was removed. No stored publishing token, alternate release path,
registry check relaxation or local usable publication was introduced.
