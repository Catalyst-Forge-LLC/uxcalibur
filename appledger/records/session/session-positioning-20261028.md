---
format_version: 0.1.0
id: session-positioning-20261028
kind: session
title: Align product purpose across the site and tool shelf
record_status: active
created_at: 2026-10-29T03:48:31.918Z
updated_at: 2026-11-12T14:33:59.000Z
recorded_by:
  id: codex
  type: agent
visibility: internal
relations: []
claims: []
data:
  session_id: session-positioning-20261028
  accomplished:
    - "Restored the broad app-design proposition and Shape/Refine/Hone scope in the site opening and metadata. The skill and locked briefs are unchanged."
    - "The product site build passed. The 390px page has no horizontal overflow or missing fragment targets."
    - "Bumped the package, AppFacts, and SkillFacts version from 0.1.5 to 0.1.6."
    - "Synced the site getfilepress pin from ^0.1.54 to ^0.1.55 and refreshed the site lockfile."
    - "Checked root scripts against ForgeTrail, AppLedger, and LocalHelm. The site package already has ship; the root package does not."
    - "Added root ship as pnpm --dir site run ship. It builds the site and then calls deploy:site. The site README now says to run pnpm ship from the repository root."
    - "Checked sibling FilePress sites. Every other app repo with a root package.json and a site ship script already delegates. jjm has site ship and no root package.json. localaudiobook has a site and no ship script yet."
    - "Bumped the package, AppFacts, and SkillFacts from 0.1.6 to 0.1.10. Moved the site getfilepress pin through ^0.1.56, ^0.1.57, and ^0.1.59."
    - "The site check now reads the getfilepress pin from site/package.json. A hard-coded ^0.1.54 was failing every later engine update."
    - "LocalHelm ship timed out after 60 seconds while Vite loaded filepress.config.ts. FilePress now loads that config with esbuild. A local site build wrote the five real redirect rules. The installed getfilepress 0.1.55 in site/node_modules carries that loader patch."
  left_off: "Version labels read 0.1.10 and the site pin is getfilepress ^0.1.59. Root pnpm ship delegates to the site. The installed site package is still 0.1.55 with a local loader patch. The FilePress checkout has the same fix and is one commit ahead of origin, unpublished. main matches origin. No new deployment from the local rebuild."
  next_steps:
    - Retry the UXcalibur ship before an engine sync, while the installed package still has the loader patch.
    - Publish the FilePress config-loader fix, then sync the site so the patch is no longer required.
    - Owner reviews and releases 0.1.10 through the established release workflow.
---

Cross-repository scope and verification: catalyst-forge/docs/reviews/tool-positioning-implementation-2026-10-28.md.

The positioning copy was committed with this record. Later commits moved the package to 0.1.10, the site pin to getfilepress ^0.1.59, and taught the site check to follow that pin. Root `pnpm ship` delegates to the site. A local rebuild confirmed the real redirects after the config-loader fix. That rebuild was not deployed.
