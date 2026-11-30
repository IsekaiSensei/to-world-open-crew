An addition should preserve everything that exists and add new capabilities. It should never silently replace an established system with a simpler description of it.

# TO WORLD — PROJECT INDEX

**Vision:** an interconnected gaming system that connects with movies and film.

**TO WORLD** is the shared seed and world foundation.

**READY MAKER ONE** is the MMORPG film project, its recognizable entry point, and the organizing objective that makes the larger system understandable. They are related, but they are not interchangeable names or a folder hierarchy.

## Public Hub

- **Public hub source:** [index.html](index.html) — TO WORLD / GERTECH overview, connected-world orientation, prototypes, audience boundaries, adult visual standards, and links to authoritative project records.
- **Hosting status:** The repository's GitHub Pages hosting was not enabled when this page was checked on 30 November 2026. The homepage source is committed and ready; a repository administrator must enable **Settings → Pages → Deploy from a branch → `main` → `/(root)`** before it has a live Pages URL.

## Start here

- **AI startup gate:** read [CHECK MY MEMORY](CHECK_MY_MEMORY.md) immediately after this README and before relying on saved Memory or prior assistant summaries. Run its lingering-error check when Memory is used.
- [Project Compass](PROJECT_COMPASS_AND_BUILD_PLAN_2026-11-26.md) — how the world, projects, game systems, and film connect.
- [READY MAKER ONE — The Living World Becomes Cinema](PROJECT_OBJECTIVE.md) — the central long-term objective.
- [World Bible](https://docs.google.com/document/d/1wiIjBtDvhunHwL7XHHaK-IFejjtd4SeIq-0z6vG7ofE/edit), [World Bible Index](https://docs.google.com/document/d/1EuFMWGdQtLO_6wIx-gGMaVrYtYLYFI4yFuWYCLiFBLY/edit), and [Controlled Glossary](https://docs.google.com/document/d/17_ZTRj0XPgmXc0cl85F9IMNoKXYsXO4vXFm3Pc7oL84/edit).
- [The Line Before the Line — Dialogue Bank](https://docs.google.com/document/d/1CFFHujAE3RCELy6HkBE7oI282k7qBd-Tzj8uilGYH6E/edit).
- [Series continuity master](https://docs.google.com/document/d/17cAA3tVQmbDiUUtUQ9p21yV6EBFfe0nZk0pCHxf0y1Y/edit) and [film router / act catalog](https://docs.google.com/document/d/1JNQmXdWkaHTYkpcnsr7OC7lbLrGqf4OrsN-9QFQIcT4/edit).

## Current game work

- **Current documented Godot source:** [GERTECH Aqua Workshop + Forge Loft](godot/GERTECH_Aqua_Workshop/).
- [Current build handoff](game/GODOT_CURRENT_BUILD_HANDOFF.md) — what the repository contains and what has or has not been tested.
- [GERTECH Game Task Register](game/GERTECH_GAME_TASK_REGISTER_2026-11-26.md) — active game tasks and verification.
- [TO FAIRY / GERTECH World Seed instructions](game/TO_FAIRY_WORLD_SEED_CURRENT_INSTRUCTIONS_2026-11-18.md).
- [Construction DNA v0.1](world_seed_v0_1/) — a separate construction-data prototype, not a completed game or proof of a connected runtime.
- [Universal Game Standards](GAME_STANDARDS.md), [shared JSON schema](UNIVERSAL_GAME_SCHEMA.json), and [example item / spawner / save data](UNIVERSAL_GAME_EXAMPLE.json).

**Current documented baseline:** TETRAFORGE is the only playable minigame in the Aqua Workshop source record. The other docks are scenery, not completed minigames. The WorldSeed inventory and universal shared backpack are not yet integrated. Read the current handoff before treating any feature as implemented or runtime-tested.

**Parallel engine work:** [GERTECH Unity Workshop](unity/) · [Unity handoff](unity/HANDOFF.md). This is a parallel C# implementation for comparison with Godot. Godot remains the source of truth for current workshop logic. Unity Editor/runtime behavior remains unverified; see its handoff. Reference artwork is local-only and is not included in Git.

## Film and series

Film production uses the [AI’s Got No Talent act router](https://docs.google.com/document/d/1JNQmXdWkaHTYkpcnsr7OC7lbLrGqf4OrsN-9QFQIcT4/edit).

Current series references:
- [Series continuity master](https://docs.google.com/document/d/17cAA3tVQmbDiUUtUQ9p21yV6EBFfe0nZk0pCHxf0y1Y/edit)
- [The Copy Episode screenplay](https://docs.google.com/document/d/1OC9NOWcvs0cJjqsSdE_ta0uavRy4i4IDCOKRTG8KYHU/edit)
- [Batch 01 — DARPA D001–D010](https://docs.google.com/document/d/1aIbHQksrFITBg4sY576qs9Mo5D77QuK-H99QSy47vtY/edit)

Cube’s quantum-table pilot plays first. The next episode returns to the DARPA accident. The Man in the Pocket connects the bench, bar, stage, and game auditions. The film/series uses the shared world and its real history as source material, then presents a directed cinematic story rather than raw gameplay footage.

## Current design and recovery references

- [Saturn Astra modular cockpit World Seed](design/SATURN_ASTRA_MODULAR_COCKPIT_WORLD_SEED_2026-11-10.md).
- [GERTECH Orbital Network Design](design/GERTECH_ORBITAL_NETWORK_DESIGN.md) — includes orbital transport, Near-Dyson and modular SPS/SBSP energy infrastructure.
- [World Layers Addendum](canon/GERTECH_WORLD_LAYERS_ADDENDUM_2026-11-26.md).
- [GERTECH Scrolls and Art Direction](design/GERTECH_SCROLLS_AND_ART_DIRECTION_2026-11-26.md).
- [Astrofarmers Union and Vessel Interconnection Index](design/ASTROFARMERS_UNION_AND_VESSEL_INTERCONNECTION_INDEX_2026-11-27.md).
- [Mesh / Four Lenses / Spawner Recovery](recovery/TO_WORLD_MESH_FOUR_LENSES_SPAWNER_RECOVERY_2026-11-26.md).
- [Armature Castle / Tier 3 Robot Build Visual Recovery](recovery/TO_WORLD_ARMATURE_CASTLE_TIER3_VISUAL_RECOVERY_2026-11-26.md).
- [A Month in the Workshop](essays/2026-11-19/a-month-in-the-workshop.md).

## Working conventions

- Work in the existing source file for the selected task. Do not create another index, handoff, or status document when a focused update to the current file will do.
- Keep project documents focused on project content; leave out commentary about the tools or process used to produce them.
- Keep engineering facts that help the work proceed: file paths, versions, implementation state, test steps, observed results, and unresolved defects.
- Preserve working systems and original files. Make changes additive and reviewable; do not silently replace an established system.
- Keep code, schemas, and technical records in GitHub. Keep original art, video, audio, and private production masters in their authorized storage; do not add art binaries to Git.
- Preserve ORDERS.md and AGENTS.md under their existing route-lock rule. Do not alter protected files without the required override.
- A design is not implementation, source presence is not a runtime test, and a successful test proves only the behavior it actually exercises.
