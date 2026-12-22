---
format_version: 0.1.0
id: session-continuity-opportunity-review-20261122
kind: session
title: Add continuity and latent-usefulness checks to the reusable UX method
record_status: active
created_at: 2026-11-22T22:20:24Z
updated_at: 2026-12-22T18:47:00Z
recorded_by:
  id: cursor
  type: agent
visibility: internal
relations: []
claims: []
data:
  session_id: session-continuity-opportunity-review-20261122
  accomplished:
    - Added an opportunity sweep for decision context, precise handoffs, repeated work, and cross-surface semantics.
    - Added supporting specification guidance for information provenance, count scope, destination state, and task-based acceptance.
    - Validated the source skill and packed installer and refreshed the personal managed Codex skill with a backup.
    - Later Helm bumps moved the package, AppFacts, and SkillFacts through 0.1.11 to 0.1.12, and the site getfilepress pin to ^0.1.60.
    - Pinned the site install commands from 0.1.9 to published 0.1.12 so the content check and ship build can pass.
    - After Helm bumped the package to 0.1.13, pinned the site install commands again and made the content-check error name the expected version.
  left_off: Site install commands match published npm 0.1.13. Local site check, build, and /install preview passed. Commit a5df25b is one commit ahead of origin/main. No push, site deployment, or phase transition.
  next_steps:
    - Retry site ship so the public install page can match the published 0.1.13 package.
    - Push the pin commit when the owner authorizes a GitHub update.
    - After each Helm version bump, update site/pages/install.md to the new package.json version before shipping.
---

Verification on 2026-11-22:

- Skill Creator `quick_validate.py` passed for source and personal installed copy.
- `pnpm skill:copy` passed: seven identical files, three resolving references, fresh isolated copy.
- `pnpm package:check` passed: twelve packed files, twelve install presets, update/backup/error paths. This builds and packs the actual public root package.
- All seven installed skill files match the repository source byte for byte.
- Managed update retained the prior personal installation at `C:/Users/acmegeek/.codex/.uxcalibur-backups/install-srRhju/previous`.
- Editorial review checked that the sweep complements whole-app scope, distinguishes existing and new capability, avoids feature quotas, preserves useful help and recovery, and keeps app-specific evidence out of the public method. This is instruction/structural validation, not a model execution experiment or measured usability result.

Release contract remains `docs/RELEASING.md`: publishable package directory is the repository root, authoritative version is root `package.json`, README source is root `README.md`, build is `pnpm package:build` (also `prepack`), and pack/installation verification is `pnpm package:check`. This run produced the local `.artifacts/uxcalibur-0.1.10.tgz` for verification only.

Read-only LocalHelm status identified the same root directory, root manifest/README, public `uxcalibur`, local and registry version 0.1.10. The pre-commit Publish plan skipped the dirty tree and reported npm authentication unavailable. Version equality does not mean these newly edited skill bytes are published; they require a new release version. No `--apply`, push, authentication change or publication was requested or executed.

After committing the method update, the read-only Publish plan reported `skip / 0.1.10 / nothing to publish` because the manifest version still matches npm; authentication remained unavailable. The verified packed bytes contain this update and the registry version has not been changed. That quiet plan is not evidence that npm includes the updated method.

The application review is saved in its own repository. Runtime and site code here were unchanged, so their rendered fixture suites were not rerun. The earlier site/deployment notes in `session-positioning-20261028` remain historical context, not work undertaken by this session.

## 2026-12-22 ship pin

Ship failed with `codex: install command must match the public release version`. `site/scripts/check-content.mjs` requires `site/pages/install.md` to pin `npx uxcalibur@${package.json version}`. Root `package.json` and npm `latest` were 0.1.12; the install page still used 0.1.9. Helm version bumps had updated `package.json`, `APP_FACTS.md`, and `skills/uxcalibur/SKILL_FACTS.md` without those site commands.

`site/pages/install.md` now pins all eight public install commands to 0.1.12. `pnpm --dir site check` and `pnpm --dir site build` passed. A local preview of `/install` showed the Codex, Claude Code, Cursor, and Grok commands at 0.1.12. The pin is commit `eec1488`. No push or Pages deployment was performed.

`pnpm --dir site qa` still fails on the homepage with two `h1` elements. That check is outside the ship build path and was not changed in this pin.

Later the same day, Helm bumped the package to 0.1.13 (`2db64fb`) and npm `latest` became 0.1.13. The install page still pinned 0.1.12, so ship failed again with the same assertion. The eight site commands now pin 0.1.13. The content check names the expected version in its error. Local site check, build, and `/install` preview passed. The pin, clearer check error, and this session update are commit `a5df25b`. No push or Pages deployment was performed for this second pin.
