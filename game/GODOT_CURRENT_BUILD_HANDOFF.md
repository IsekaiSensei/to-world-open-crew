# GERTECH — GODOT CURRENT BUILD HANDOFF

**Updated:** 29 November 2026  
**Project:** GERTECH Aqua Workshop + Forge Loft  
**Status:** ACTIVE GITHUB SOURCE MIRROR / GODOT RUNTIME NOT VERIFIED

This is the current public source and verification handoff. It is not a private archive inventory or a download list. The current code reference is the single project tree at [godot/GERTECH_Aqua_Workshop/](../godot/GERTECH_Aqua_Workshop/). Private archive names, IDs, checksums, URLs and owner-media filenames are intentionally not published in this public repository.

## 1. Current source and launch points

- **Project root:** godot/GERTECH_Aqua_Workshop/
- **Godot target:** 4.7; GL Compatibility renderer; MSAA 3D = 2 as recorded in project.godot.
- **Main scene:** res://scenes/workshop.tscn
- **Main script:** res://scripts/workshop.gd
- **Foundry scene:** res://theme_foundry/forge_foundry.tscn
- **Foundry script:** res://theme_foundry/forge_foundry.gd
- **Current public source is the GitHub project tree**, not an old ZIP name or a stale local archive. Compare any local Steam Deck project against the current source before copying files. Preserve the user's current working folder and user:// saves; do not overwrite them blindly.

The owner reported deleting many older local versions after version proliferation. Do not ask the owner to restore or recreate a superseded archive by filename. Use the current actual local project and the current GitHub source as the comparison points.

## 2. What the inspected source implements

1. **Walkable first-person 3D Aqua Workshop / Forge Loft:** procedural workshop architecture, arrival gallery, biomineral/shell foundry, crystal-growth gallery, living-metal lab, six-vat room, DNA chamber, mouse-maze exhibit, material-intake docks, overhead routing and modular WorldSeed display.
2. **One playable minigame:** the 10×20 Tetris / Forge Foundry, named **TETRAFORGE**. It supports the I/O/T/L/J/S/Z tetrominoes, movement, rotation, hold, heat/gravity, material inputs and completion receipts. Outputs recorded in source include packed_block, stabilized_frame, forged_blank and scrap.
3. **Inventory:** workshop/inventory.gd is the Aqua Workshop API frontend to worldseed/world_seed.gd. Material receipts debit actual stock and commit outputs through the local WorldSeed. The source includes the visor-chip capacity upgrade costing 4 packed_block plus 1 forged_blank.
4. **WorldSeed 1.0:** graph vertices, edges, assemblies, optional tetrahedra, event records, stock and equipment; save/load through user://gertech_worldseed_v1.json. The older workshop configuration can be imported from user://gertech_workshop.cfg.
5. **Construction tools:** lattice growth, inventory-funded module placement, 2D Delaunay connections, 3D tetrahedralization, silhouette/tetra demonstration, Foundry entry/exit and upgrade tools.
6. **Reset:** F9 twice within five seconds arms the reset, backs up the current JSON to user://gertech_worldseed_before_reset.json, clears the constructed graph, resets starter stock and saves. This is source behavior only; interactive behavior remains runtime-unverified.
7. **Visual pass:** gold/crystal presentation, underwater sky/caustics, PBR materials, service pipes, window frames, trusses, fixtures and visual quality profiles 0–3. The graphics-first direction also calls for better glass/metal/crystal materials, material variants, real roughness/reflection response, scale, lighting and stable modular nodes while preserving TETRAFORGE behavior. These are presentation features; decorative joints and gold edges are not automatically physical ports, inventory items or valid graph connections.

## 3. Minigame and project boundaries

- **TETRAFORGE is the only playable minigame in the current Aqua Workshop source record.**
- Mouse Maze, DIG DOG, Breakout, Frogger, Asteroids and Space Invaders are physical docks / scenery in this source baseline, not completed playable loops.
- **DIG DOG** is the approved mining-dock UI name. “Dig Dug” is an external mechanic reference, not the in-game label. The public source change is recorded in commit [ca165f8](https://github.com/IsekaiSensei/to-world-open-crew/commit/ca165f8edf69df43a4c9a36d670ac6c46d538b16); that commit changes the dock label only, not gameplay.
- A separate isolated **BREAKOUT / refined-parts** prototype was explicitly authorized in [issue #13](https://github.com/IsekaiSensei/chat.work.open.ai/issues/13). That authorization does not mean it is merged into the main workshop or that its receipts can write to core inventory.
- JezzBall, Boids, grayscale metal finishing, plasma processing, wafer dicing, chiplet packaging and structural-color ideas remain design proposals in the [November 11 cross-window handoff](GODOT_CROSS_WINDOW_HANDOFF_2026-11-11.md). They are not implemented gameplay or current core assignments.
- Molds/pour and ceramics/clay were also flagged as future manufacturing systems to retain in design. They are not implemented in the current source baseline.

## 4. Historical indentation error and current source check

The supplied Godot 4.7.2 screenshot showed a real parser error at res://scripts/workshop.gd:372: spaces were used for indentation where the file used tabs, and the debugger showed 19 errors.

The source repair history is preserved in GitHub:
- [33e2638](https://github.com/IsekaiSensei/to-world-open-crew/commit/33e2638f33a1feadd92fd1f1a7e14bb1261e0f6e) — normalized the sample-parts and reset blocks in scripts/workshop.gd.
- [8bb6971](https://github.com/IsekaiSensei/to-world-open-crew/commit/8bb6971096c0e44d569bc2e2120210b6926f63d3) — normalized worldseed/world_seed.gd.
- [f8309d7](https://github.com/IsekaiSensei/to-world-open-crew/commit/f8309d7b9f0717f04ade841902d22ff5cef50dbe) — normalized workshop/inventory.gd.
- [06730aa](https://github.com/IsekaiSensei/to-world-open-crew/commit/06730aa0f51d9d60206d7e6707581d65d2f115e7) — normalized worldseed/seed_renderer.gd.
- Later [ca165f8](https://github.com/IsekaiSensei/to-world-open-crew/commit/ca165f8edf69df43a4c9a36d670ac6c46d538b16) changed the approved DIG DOG dock label only.

**Static GitHub readback on 29 November:** the four repaired GDScripts (scripts/workshop.gd, worldseed/world_seed.gd, workshop/inventory.gd, worldseed/seed_renderer.gd) have tab-indented code and no leading-space or mixed-indentation lines in the inspected files. This confirms the text-level repair in the current GitHub source. It does **not** prove Godot parsed, imported or ran the project successfully.

## 5. Verification ledger

**Previously recorded PASS results (not engine-runtime passes):**
- Archive CRC/inventory checks on earlier owner-held packages.
- Python geometry test tests/check_voxel_tetra.py: 3/3 assertions passed for nondegenerate tetrahedra, conforming shared faces and no artificial shared-face boundary/nonmanifold triangle.
- Static source/path checks recorded in the dated handoff.

**NOT RUN / NOT VERIFIED in the current GitHub handoff environment:**
- Godot 4.7 editor import or headless parser run.
- Main-scene launch and full project parse after import.
- TETRAFORGE playthrough, material debits, outputs and receipt behavior.
- Save/reopen, persistence, F9 backup/reset and recovery from backup.
- GLB import, collision, exact in-engine scale and visual/material QC.
- Steam Deck controller/input behavior, FPS, GPU load or quality-profile performance.

Do not record PASS without a real engine run and evidence. If a new error appears, record the actual Godot version, file path, line, debugger output and screenshot.

## 6. Inventory, schema and layer boundaries

- Aqua Workshop's local WorldSeed.inventory and the universal shared backpack are **UNRESOLVED / NOT INTEGRATED**. Do not create duplicate ledgers, infer an adapter, silently migrate saves or treat the local inventory as the universal backpack.
- Aqua Workshop remains a distinct legacy source/save schema relative to the separate [TO FAIRY World Seed instructions](TO_FAIRY_WORLD_SEED_CURRENT_INSTRUCTIONS_2026-11-18.md). Do not overwrite either project.
- Use [GAME_STANDARDS.md](../GAME_STANDARDS.md), [UNIVERSAL_GAME_SCHEMA.json](../UNIVERSAL_GAME_SCHEMA.json) and [UNIVERSAL_GAME_EXAMPLE.json](../UNIVERSAL_GAME_EXAMPLE.json) for shared items, spawners, world-local spawn points, transitions and persistence. Their existence is not proof every game has implemented them.
- Keep Orbital, Gate, Workshop and WorldSeed mechanisms distinct. A decorative lattice or a drawn line is not proof of a physical port, powered connection, spawn point or transport route.

## 7. Public/private asset boundary

The public GitHub tree contains the project source and public-safe generated presentation assets. Original owner-provided meshes and source-associated media are not published here. A separate owner-controlled construction-mesh packet discussed in the November 11 handoff is a different source-input set from the original binary assets omitted from the Aqua Workshop mirror; neither set is a tested Godot import package.

Do not add private art, source media, private filenames, file IDs, checksums, Drive URLs or private asset manifests to this public repository. The public-safe summary is [SOURCE_ASSET_MANIFEST.md](../godot/GERTECH_Aqua_Workshop/SOURCE_ASSET_MANIFEST.md). Obtain private source material only through the owner's assigned private-source process.

## 8. Current next verification lane

The next engineering work is verification of the existing source, not a rebuild:
1. Open the current GitHub project or the owner's actual current local copy in the intended Godot 4.7 environment.
2. Record the exact editor/runtime version and import result.
3. Run the main scene and inspect debugger output.
4. Play one complete TETRAFORGE round and verify material receipts.
5. Test save/reopen and F9 backup/reset on a copy of the project.
6. Test controller/input and performance on the Steam Deck.
7. Test private source-asset imports only in an isolated copy with owner authorization; do not alter the working project or publish private assets.

**End state:** current source is identifiable; known design proposals remain separate; runtime status is honestly UNVERIFIED. No source code, scene, save schema or artwork was modified by this documentation update.
