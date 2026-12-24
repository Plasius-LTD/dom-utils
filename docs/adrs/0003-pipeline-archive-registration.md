# ADR 0003: Register only the verified pipeline archive

Status: Accepted, 2026-12-24; trusted publisher enrolled, usable release pending.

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
