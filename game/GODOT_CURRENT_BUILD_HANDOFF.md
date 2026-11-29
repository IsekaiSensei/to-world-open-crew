> **18 NOVEMBER 2026 — TO FAIRY / WORLD SEED.** The 3D movable Platonic-solid World Seed and save-memory requirements are in [TO FAIRY WORLD SEED CURRENT INSTRUCTIONS](TO_FAIRY_WORLD_SEED_CURRENT_INSTRUCTIONS_2026-11-18.md). Aqua Workshop remains a distinct legacy source and save schema.

> **2026-11-11 CRITICAL ZIP RESTORATION — FIXED.zip MISSING CLASS FILES.** The supplied `GERTECH_Aqua_Workshop_Premium_Graphics_First_2026-11-11_FIXED.zip` is incomplete: **54 entries**, SHA-256 `6e98da7c5fb125c1d004b46377350583342a3002e683a7aa510a4b05efa6cd7c`, missing **28 project files**, notably `workshop/inventory.gd` (declares `class_name WorkshopInventory`), its UID, all 24 `worldseed/*.gd`/UID entries, and `workshop_corrected.gd`/UID. Godot error `scripts/workshop.gd:16:14 Could not find type "WorkshopInventory" in current scope` results from packaging omission, not from the tab-indentation repair. **NEW COMPLETE RESTORED ZIP:** [GERTECH_Aqua_Workshop_FULL_RESTORED_WorkshopInventory_Fix_2026-11-11.zip](https://drive.google.com/file/d/1SWdRtFJ4hpi58xxjS6T9CxGdnjtxEAyo/view?usp=drivesdk), **82 entries**, SHA-256 `30a72e41e89fa47636cb21249e2439f112ae887a634e20f772eac0b90288aaac`, size **1,535,538 bytes**. Exact extracted files match the previous complete 82-entry tab-indentation hotfix; only the omitted project files were added back, no gameplay edits. ZIP CRC **PASS**; `tests/check_voxel_tetra.py` **3/3 PASS**; direct resource-file references complete (one dynamic `res://assets/premium/` directory path is intentionally a folder). **Godot 4.7 parser/engine launch has not yet been tested.** Replace the incomplete extracted **entire folder** with a fresh extraction of the complete ZIP, or import as a separate Godot project; do not just replace `workshop.gd` and leave `workshop/` or `worldseed/` absent. The GitHub source mirror already includes these scripts; this change fixes a bad ZIP, not GitHub code. **Private Drive:** keep the ZIP and original art private.

> **29 NOVEMBER 2026 — LATEST OWNER-CONFIRMED PACKAGE POINTER.** The latest owner-confirmed archive located in the reviewed GitHub records is `GERTECH_Aqua_Workshop_FULL_RESTORED_Dig_Dog_UI_2026-11-11.zip`, private Drive file https://drive.google.com/file/d/1oESoWFwdAPD_9NT0c-66YyTGZXPJGv3c/view?usp=drivesdk , SHA-256 `771b63f2314586319a0fb6af5edb78e20babc49863856309a7011603439b05ff`, **82 entries / 1,535,536 bytes / ZIP CRC PASS**. The owner-confirmed-current receipt is recorded in [issue #12, comment 6880668384](https://github.com/IsekaiSensei/chat.work.open.ai/issues/12#issuecomment-6880668384). The earlier `30a72e41...` restored package and `cc8c3ed6...` Premium Graphics First package remain historical lineage, not the latest owner-confirmed archive pointer. The 14 November audit describes the 771b package as a presentation-label-only correction (two text labels in `scripts/workshop.gd`, two occurrences in `README.md`); this does not alter gameplay or prove runtime operation. No byte-for-byte comparison of that private ZIP against the current public source tree was performed in this review. Keep the complete ZIP and original artwork private. Godot runtime remains **UNVERIFIED**.

# GERTECH — GODOT CURRENT BUILD HANDOFF
**Last local package:** 2026-11-11 · **Status:** Public code mirror and document; complete private ZIP release candidate; **Godot runtime not verified**.

## Current game
The current source archive was compared against the four intermediate releases. The GitHub source tree contains the 63 original text files and nine `.import` sidecars. This is the same workshop project; compare local working files before merging.

**Current full ZIP:** `GERTECH_Aqua_Workshop_Premium_Graphics_First_2026-11-11.zip`  
**SHA-256:** `cc8c3ed6cb41ecac102715b06256ebb9630aeacb4507b6370822d8ca27124276`  
**Archive:** 1,534,914 bytes, 82 files, ZIP CRC PASS (verified locally 2026-11-11).  
**Complete ZIP kept private:** https://drive.google.com/file/d/1bYIhdn3Cvy39TXIXONGhS8sANoYdfsg_/view?usp=drivesdk  
**Code source location:** [`godot/GERTECH_Aqua_Workshop/`](../godot/GERTECH_Aqua_Workshop/)  
**Private dependencies:** [`SOURCE_ASSET_MANIFEST.md`](../godot/GERTECH_Aqua_Workshop/SOURCE_ASSET_MANIFEST.md) and [`PRIVATE_ASSET_SOURCE_MANIFEST.md`](../godot/GERTECH_Aqua_Workshop/PRIVATE_ASSET_SOURCE_MANIFEST.md). Original GLBs and the source-associated PNG remain in Drive.

## Godot startup, path and rendering baseline
- Engine target: **Godot 4.7** as recorded in `project.godot` features; no actual 4.7 runtime run performed here.
- Renderer: **GL Compatibility** (`renderer/rendering_method = "gl_compatibility"` for desktop/mobile), MSAA 3D = 2.
- Project root (inside ZIP or source mirror): `GERTECH_Aqua_Workshop/`.
- Project configuration: `project.godot`; main scene `res://scenes/workshop.tscn`; active workshop script `res://scripts/workshop.gd`.
- Other scene: `res://theme_foundry/forge_foundry.tscn`.
- Running on Deck: import the complete ZIP as a *new* separate folder, don't overwrite the prior working version or delete `user://` save data. If high profile is heavy, change `gertech_visuals/quality_level` 3→2→1; `0` disables premium decorative pass only.

## What is actually implemented (from inspected source)
1. Walkable first-person Aqua Workshop / Forge Loft environment generated using `scripts/workshop.gd` plus `scripts/explorer.gd`: arrival, shell/biomineral foundry, crystal growth, living-metal lab, six-vat array, DNA chamber, mouse maze exhibit, overhead routing, classic arcade-themed intake docks, functional Tetris console and modular graph visualization.
2. **One functional minigame:** 10×20 Tetris / Forge Foundry. `core/tetris/tetromino_grid.gd` supplies board/collision; `theme_foundry/forge_foundry.gd` supplies pieces (I/O/T/L/J/S/Z), movement/rotation/hold/heat/gravity and completion receipts. Input budgets from inventory include `ore`, `salvage`, and optional `pure_component` alloy placements. Outputs tracked in code: `packed_block`, `stabilized_frame`, `forged_blank`, `scrap`. Separate core interface is `core/game_loop/minigame_interface.gd`. **Do not create more playable arcade loops from their display docks.**
3. Shared state: `workshop/inventory.gd` is a frontend to `worldseed/world_seed.gd` and commits material receipts against actual consumed stock; output/upgrades debit a single inventory. Exchange makes one visor-chip capacity upgrade costing **4 packed blocks + 1 forged blank**. `WorldSeed.apply_material_receipt` enforces material consumption. Legacy `user://gertech_workshop.cfg` can be imported.
4. WorldSeed 1.0 graph/event/saving: vertices, edges, assemblies, optional tetrahedra, events, stock and equipment; `worldseed/vertex.gd`, `edge.gd`, `assembly.gd`, `tetrahedron.gd`, `delaunay_edges.gd`, `delaunay_3d.gd`, `seed_renderer.gd`, `silhouette_tetra_mesher.gd`, `vertex_lattice_growth.gd`, `module_types.gd`, `world_event.gd`. Save/load: `user://gertech_worldseed_v1.json`; graph and stock persist via `to_data/load_data/save_to_disk/load_from_disk`. This is **not** proof that the separate Construction DNA 0.1 port schema was merged or that decorative edges are valid ports.
5. Manual tools in `scripts/workshop.gd` support lattice growth, inventory-funded module placement, 2D Delaunay connections, 3D tetrahedralization, silhouette demo, Forge entry/exit and upgrade. Existing interface/controls retained. **Reset:** F9 twice within five seconds prompts then backs up current JSON to `user://gertech_worldseed_before_reset.json`, clears constructed graph and resets starter inventory via `reset_to_empty_starter_stock`, saves again; no auto-rebuild of the starter lattice is intended on the revised reset path. This is source behavior, **runtime untested**.
6. Visual-only Foundry: newer graphic skins `graphics/foundry_cell_skin.gd` and `graphics/foundry_console_skin.gd` draw gold/crystal cells, casing, flow and heat instruments; the existing material accounting, 10×20 board and controls remain unchanged from the original. Original prior independent visual patch exists but is *included* in the premium whole-project package.
7. WorldSeed presentation uses `graphics/gertech_visual_kit.gd` and `graphics/gertech_galaxy.gdshader` to draw clear crystal/gold/gas-galaxy motifs; display joints are expressly **not** valid inventory or physical graph connections.
8. **Latest premium 3D visual pass:** `graphics/premium_workshop_pass.gd`, `graphics/aqua_caustics.gdshader`, surface PBR textures (eight neutral generated PNGs now also committed to public GitHub by a separate authorized window), practical lights, underwater sky/caustics, service pipes, rim braces, observation-window frames, ceiling trusses, floor fixtures and extra display GLB components. `project.godot` introduces visual-only quality profile **0 / 1 / 2 / 3 (default 3)**. No physics, inventory, minigame, simulation, or control changes were made in this **final premium pass**.

## Actual package lineage and file modifications
Original inspected ZIP (9:54 a.m.):
`gertech_-_aqua_workshop_+_forge_loft_2026-11-11_09-54-53.zip`, SHA-256 `91ad30f4e9516fe0da38f8978e71c8e79cef2d8d65dd0d2fa53a1688e5556411` (63 file entries plus directory records; original record said 76 archive entries counting folders).

1. **Procedural graphics upgrade** `GERTECH_Aqua_Workshop_Procedural_Graphics_Upgrade_2026-11-11.zip`, SHA `47946b158f3c81ed78e6d9c3cb85fc40538de0d9d9b316c538886111bb41b597`. Modified `scripts/workshop.gd` and `theme_foundry/forge_foundry.gd`; added temporary first-pass graphics `graphics/gertech_materials.gd`, `gertech_node_kit.gd`, `workshop_visual_pass.gd`, `worldseed_detail_view.gd`, `foundry_cell_skin.gd`, `graphics/shaders/galaxy_core.gdshader`, plus graphics documentation. These early experimental visual files **are not** the latest tree: later packages replaced/omitted them.
2. **Isolated Foundry visual-only pass** `GERTECH_Forge_Foundry_Visual_Only_2026-11-11.zip`, SHA `2e8c34a4863225621185b5ed0213db94efaec566bb16b8b1c03e737269f2dbe3`; standalone **visual-only patch** `GERTECH_Forge_Foundry_Visual_Patch_2026-11-11.zip`, SHA `f8d7ed02a44364a7a390ca85eb5069bc158975e07de58a324966523c0378418c`; patched `theme_foundry/forge_foundry.gd`, `graphics/foundry_cell_skin.gd`, added `graphics/foundry_console_skin.gd`, `FOUNDRY_VISUAL_UPGRADE_README.md`. **That patch is older than the latest full ZIP; do not overlay it over newer reset/premium code.**
3. **Crystal/gold lattice, save/reset and F9 improvements** `GERTECH_Modular_Crystal_Gold_Foundry_Reset_2026-11-11.zip`, SHA `8b8cf035f8d930348bd358730d5eb6f17f0c20d7a3793807c2cbbf1b6c73a09f`; associated patch `GERTECH_Modular_Crystal_Gold_Graphics_And_Reset_Patch_2026-11-11.zip`, SHA `b38e289ad5ebb26aeaa9442b9bf84df3606573007f6e1f88c24aedb203be4b09`. Modified `worldseed/world_seed.gd`, `workshop/inventory.gd`, `worldseed/seed_renderer.gd`, `theme_foundry/forge_foundry.gd`, `scripts/workshop.gd`, `README.md`; new `graphics/gertech_visual_kit.gd`, `graphics/gertech_galaxy.gdshader`.
4. **Latest Premium Graphics First full-project** (SHA and URL above). Relative to previous reset ZIP: only **`scripts/workshop.gd`** and **`project.godot`** modified; **13 new files** added: `PREMIUM_WORKSHOP_BUILD_2026-11-11.md`; `graphics/premium_workshop_pass.gd`, `graphics/aqua_caustics.gdshader`; three original private GLB samples (`conduit_U`, `cube_half`, `manifold`); eight neutral PBR PNG images (listed in asset manifest). **All gameplay and WorldSeed script files remain byte-for-byte unchanged in this final premium pass.**

## GitHub source mirror coverage — what is / is not present
- New `godot/GERTECH_Aqua_Workshop/` carries **all 63 text-file contents** from the last complete ZIP: `project.godot`, both `.tscn` scenes, active and preserved legacy GDScripts, `.uid` sidecars, `.gdshader` shaders, `.import` text metadata, original `README.md`, visual upgrade notes and `tests/check_voxel_tetra.py`.
- **Ten original binary members remain private:** 9 authentic GLB component meshes and 1 source-associated `assets/gertech_cube/parts/cube_1m_0.png`. **Nine safe PNGs are public:** 8 generated neutral PBR textures and 1 generic demo silhouette. The private complete ZIP supplies the original GLBs, cube texture and import layout.
- No new Godot application logic was written *in this GitHub handoff step*: the source is a verbatim mirror of the latest ZIP’s public-safe text files.
- Historical unmodified GDScript copies `scripts/workshopver1.gd` and `workshop_corrected.gd` are preserved from the source archive but **NOT** the active `scripts/workshop.gd`; do not treat them as newer working code or merge over it.

## Tests performed and verified locally
- Five source/derivative ZIPs opened and passed Python `zipfile.testzip() == None`: original 9:54, procedural graphics, Foundry visual-only, modular reset, premium.
- SHA-256 of the original and each intermediate/final zip computed and reported above.
- Relative-file byte comparison performed at every stage; **premium vs reset** modified only `scripts/workshop.gd` and `project.godot`; all other existing files byte-identical and 13 added.
- Extracted premium ZIP; `python tests/check_voxel_tetra.py` returned code **0**:
  - PASS — 6 nondegenerate tetrahedra per occupied voxel;
  - PASS — shared faces conform across x, y and z neighbors;
  - PASS — no nonmanifold triangle or artificial boundary on shared faces.
- **Source inventory:** all 63 original text files are present in GitHub, along with 9 `.import` sidecars. Ten source-associated binary assets remain private.
- **NOT tested:** any Godot editor import, GDScript parser/headless start, game start, render quality screenshots, framerate, game controller runtime, Steam Deck, save/load migration or post-reset interactive behavior. Godot executable was unavailable in this environment; direct Git network from local container was unavailable (connector used).

## Problems, caveats and deferred work
- An earlier screenshot showed a mixed-indent GDScript parse error during a rerun; a later rerun was reported to work. The error has not been rechecked against the latest package in Godot; test the current Foundry parse.
- GPU load and unsupported GL effects on Steam Deck are unknown. Some premium geometry may require geometry batching/LOD or lower quality 2/1.
- The public repo lacks the 9 original GLBs and their source-associated cube PNG; generated neutral PBR PNGs and the demo silhouette are present. Use the private ZIP for the original assets; do not publish restricted artwork.
- Verify 4.7 imports/materials/GLB scale, stage/collisions, class_name resolution and scene launch; test Foundry control, input debit/output accounting, restart, F9 backup/reset, WorldSeed save/load on a **copy** of the project and save.
- Unrealized / **DESIGN ONLY**: coral idle aquarium and biomineral materials, additional arcade minigames, Palworld-like manual bench→robot-worker automation, distributed constellation / von Neumann industrial network, rocket-car modular progression, drones/swarm coding, age-appropriate visual style packs, full hardware-adaptive renderer. See [Nov 11 owner game direction](GERTECH_WORKSHOP_GRAPHICS_FIRST_OWNER_DIRECTION_2026-11-11.md). These are not released gameplay.
- The existing [GERTECH research notes](https://github.com/IsekaiSensei/chat.work.open.ai/blob/main/brainstorm/GERTECH_SHARED_BRAINSTORM_2026-11-10.md) remain the single shared design record. Do not create a duplicate. Separate existing [Construction DNA v0.1](../world_seed_v0_1/) needs versioned graph-to-ports adapter proposal/testing, not a blind overwrite. Film instructions remain unchanged.

## Integration next action
Before editing, compare the repository source to the actual current Godot project files by path and SHA. Do not overwrite a newer working project. Restore private binary assets in a separate local clone from the cited complete ZIP, then run Godot 4.7 GL Compatibility import, startup, and gameplay checks. Record the observed console output, performance, and screenshots with the current task record.

## 2026-11-11 addendum — Vacuum-crystal canisters and living-metal design

### Visual source context
A reference shows a flexible open-lattice robotic leg alongside a vacuum/helium experiment. The design direction combines vacuum-crystal / solidified-light mana visuals with Platonic canisters.

### Latest build record
- **Latest identified full project ZIP:** `GERTECH_Aqua_Workshop_Premium_Graphics_First_2026-11-11.zip`.
- **SHA-256 in upstream verified build receipt:** `cc8c3ed6cb41ecac102715b06256ebb9630aeacb4507b6370822d8ca27124276`. This conversation did **not** download or compute its ZIP hash; keep the exact source archive and its digest together.
- **Private complete ZIP and original assets:** https://drive.google.com/file/d/1bYIhdn3Cvy39TXIXONGhS8sANoYdfsg_/view?usp=drivesdk
- **Existing public-safe text/code source:** [`godot/GERTECH_Aqua_Workshop/`](../godot/GERTECH_Aqua_Workshop/). This source was published by a *different* contributing window and was already there when this one checked it; **no duplicate project or replacement source directory was created**.
- **Engine/config confirmed by GitHub text readback:** `project.godot` targets Godot **4.7**, **GL Compatibility**, desktop/mobile `gl_compatibility`, MSAA 3D 2. Main `res://scenes/workshop.tscn` attaches `res://scripts/workshop.gd`; Foundry scene `res://theme_foundry/forge_foundry.tscn` attaches `theme_foundry/forge_foundry.gd`. The published main scene, premium workshop pass, Foundry visual skins, inventory, module types and WorldSeed scripts were opened from GitHub.
- **Existing architecture:** workshop/procedural 3D boxes, beams, cylinders and toruses; crystal/glass/gold metal PBR visual pass; underwater lighting, caustics, generated trims and meshes; 0–3 quality setting; functional Tetris Foundry 10×20 production, universal `workshop/inventory.gd` forwarding to `worldseed/world_seed.gd`, resource receipts, save/load graph and F9 reset. Premium gallery code is `graphics/premium_workshop_pass.gd`; visual-only Foundry code is `graphics/foundry_cell_skin.gd`, `graphics/foundry_console_skin.gd`.

### Design material
1. **Flexible living-metal android anatomy:** Reference: [`@techniahqrobot` robotic-leg Short](https://www.youtube.com/shorts/CJ8Y0f0ZbW8). Preserve the deformable open-weave, muscle/tendon-like lattice that compresses on the inside of flexion, stretches on the outside and returns smoothly. For fictional GERTECH androids, integrate golden structural fibers beneath the porcelain-ivory synthetic skin and around the crystalline joint hardware. Avoid conventional exposed hydraulic pistons, a liquid-mercury humanoid, or a new named character. The real reference is flexible robotic polymer, not a demonstrated metallic organism.
2. **Vacuum-crystal canisters and mana visual grammar:** Different vacuum conditions within crystal parts; mana is “solidified” or organized light; Platonic-solid canisters hold things that give connected parts effects. Scientific language grounds the visuals without requiring the fiction to be defended. Show **visible canister → mounted socket → channel/coupling → movement/discharge through part → physical result** rather than “POP, there it is.” Allow the contained state to align or concentrate before the joint, tool or wing responds.
3. **Keep existing shape law:** Five Platonic forms and the original TUR GEMS visual source are preserved. Existing android node assignments remain shoulder yellow D12, elbow/wrist red D6, hip/knee violet tetrahedron, ankle/wing base blue D20, spine/core green cube/hex. Generic per-solid fire/shield/etc. effect mappings from discussion were illustrative, not replacement assignments. Physical geometry and icons must remain readable without relying on hue alone.
4. **Related source documents:** [World Book](https://docs.google.com/document/d/1wiIjBtDvhunHwL7XHHaK-IFejjtd4SeIq-0z6vG7ofE/edit) section `GERTECH — VACUUM-CRYSTAL MANA CANISTERS / VISIBLE EFFECT PATH`; [World Bible Index](https://docs.google.com/document/d/1EuFMWGdQtLO_6wIx-gGMaVrYtYLYFI4yFuWYCLiFBLY/edit).
5. **Physics reference only:** Owner showed [Veritasium vacuum/silvered flask, liquid helium and quantum behavior](https://www.youtube.com/watch?v=KfODG5REyss). Light-matter polariton/supersolid experiments motivate visual language, but neither liquid helium nor vacuum creates an already-existing stored solid-light fuel. Do not silently convert source science into game inventory/energy economics.

### Compatibility and integration — NOT CODE YET
- **Do not change** the working 10×20 Foundry cell rules, tetromino movement/hold/heat, material consumption/production, visor exchange, single inventory, or existing player controls simply to show canister visuals.
- First **prototype one display-only** canister/lattice bend in an isolated additive scene or approved part of `graphics/premium_workshop_pass.gd`; use existing quality-level switch and approved geometry. Decorative energy tracks remain **non-functional** until actual WorldSeed vertex/module/port identifiers are validated; visible gold links are not automatically Construction DNA ports.
- Current `WorldSeed` v1.0 uses `user://gertech_worldseed_v1.json` and typed module strings; **no vacuum-canister schema, mana inventory keys, new behavior receipts or save/load migration were implemented in this conversation**. A later physical gameplay module would require an explicit versioned schema/receipt rule and backward-compatible migration and tests, never silent graph mutations.
- No new minigame, unexplained power source, unapproved character identity, video/film instruction or user art is created by these notes.

### Files, bugs and tests — strict evidence
- **GitHub game-source files created/modified/replaced by this window:** NONE (`.gd`, `.tscn`, `.gdshader`, `project.godot`, ZIP and assets untouched). This window contributes documentation only.
- **Static checks performed THIS window:** GitHub readback PASS for `project.godot`, main scene, `scripts/workshop.gd`, active Foundry scene/script, `workshop/inventory.gd`, `worldseed/world_seed.gd`, `worldseed/module_types.gd`, visual-only Foundry skins and premium workshop visual pass. Foundry code references its existing core/grid and visual skin scripts; main scene references active workshop script; WorldSeed source declares current version `1.0` and `user://gertech_worldseed_v1.json`. These are source-text checks, **not syntax, import or runtime passes**.
- **Runtime checks pending:** Godot executable/editor, scene start, import and parse, gameplay inputs, Tetris receipts, save/load/reset, Steam Deck controller/FPS, PBR reflections, original GLB scale, and ZIP SHA/CRC. Upstream ZIP CRC and Python tetrahedral tests are separate test results.
- **Bugs discovered/fixed in this conversation:** NONE. Earlier reports of mixed indentation/parse failures in `scripts/workshop.gd` and `worldseed/world_seed.gd` remain **unresolved by this window**; test with actual Godot 4.7 before claiming clearance. Runtime graphics/performance and source asset import remain open verification tasks.
- Source art stays in its authorized Drive location under the existing [asset manifest](../godot/GERTECH_Aqua_Workshop/ASSET_SOURCE_MANIFEST.md). Film instructions remain unchanged.

**Next technical work:** inspect the latest source before editing; run a real Godot 4.7 GL Compatibility import, parse and playtest; compare the selected art and joint anatomy; then optionally prototype a visual-only canister/lattice bend with cause-to-effect and performance checks. Only introduce a stock/WorldSeed effect when its behavior and material accounting are specified. This entry is a design handoff.


## 2026-11-11 — Godot 4.7.2 live parser error: mixed indentation

**Live Godot screenshot:** Godot 4.7.2 stable, `workshop.tscn`, script debugger showing `Parser Error: Used space character for indentation instead of tab as used before in the file` at `res://scripts/workshop.gd:372`, with 19 errors displayed. This is an actual engine parser rejection. Additional parse issues may remain after the indentation blockers are removed.

**NON-BEHAVIORAL SOURCE REPAIRS PUSHED TO GITHUB MAIN (source whitespace only, no statement/token changes):**
- `scripts/workshop.gd` lines 370–377 and 380–392: 21 space-indented lines → tabs. Commit [33e2638](https://github.com/IsekaiSensei/to-world-open-crew/commit/33e2638f33a1feadd92fd1f1a7e14bb1261e0f6e).
- `worldseed/world_seed.gd` lines 213–222: 10 lines → tabs. Commit [8bb6971](https://github.com/IsekaiSensei/to-world-open-crew/commit/8bb6971096c0e44d569bc2e2120210b6926f63d3).
- `workshop/inventory.gd` lines 69–84: 16 lines → tabs. Commit [f8309d7](https://github.com/IsekaiSensei/to-world-open-crew/commit/f8309d7b9f0717f04ade841902d22ff5cef50dbe).
- `worldseed/seed_renderer.gd` lines 81–189 (105 lines with space indentation) → tabs. Commit [06730aa](https://github.com/IsekaiSensei/to-world-open-crew/commit/06730aa0f51d9d60206d7e6707581d65d2f115e7).

**VERIFIED:** Re-fetched each corrected public GDScript from GitHub. All four have exclusively tab indentation in operative code; code without leading whitespace byte-for-byte unchanged. Six additional game scripts were spot-checked; dedicated Foundry skin scripts use spaces consistently within themselves and need no conversion. **Runtime checks pending:** headless Godot import/run, complete syntax/typing after these first parser issues, or Steam Deck FPS.

**Private Drive ZIP:** `GERTECH_Aqua_Workshop_Premium_Graphics_First_2026-11-11.zip` remains as supplied. The Steam Deck extraction remains on its prior version until the four named scripts are patched in place or a new tested release is produced. Preserve the current project and saves; do not substitute older ZIPs or multiply archives for an indentation fix.


---

## 26 NOVEMBER 2026 — WORLD-LAYER ALIGNMENT ADDENDUM

**Status:** Documentation/governance update only. No Godot source, scene, inventory, WorldSeed schema or save file changed in this update.

- **Current game baseline remains unchanged:** GERTECH Aqua Workshop + Forge Loft. TETRAFORGE is the only playable 10×20 Tetris / Forge Foundry minigame in the recorded source baseline. Six other docks are scenery only.
- WorldSeed 1.0 graph, local inventory and save/reset paths remain source-present in the Aqua Workshop record; **Godot engine/runtime remains untested** in the existing handoff environment.
- Aqua Workshop remains **legacy source / save schema** relative to the distinct TO FAIRY World Seed direction. Do not merge or overwrite either source.
- WorldSeed local inventory ↔ universal shared backpack remains **UNRESOLVED**. No duplicate ledger, inferred adapter, automatic merge or save migration is authorized.
- Orbital transportation and Gate transportation are separate mechanisms. Orbital uses celestial mechanics and calculated transfers; Gate uses the GERTECH pocket-dimension connection system.
- Orbital, Gate, Workshop and WorldSeed layers each govern their own mechanisms. An interface between layers does not collapse their rules.
- Near-Dyson / Orbital Network, halo/Lissajous and manifold dynamics, directed aggregation, MICRO/MESO/MACRO and arcade-to-simulation mappings remain **DESIGN ONLY**.

Canonical pages: [Orbital Network Design](../design/GERTECH_ORBITAL_NETWORK_DESIGN.md) · [World Layers Addendum](../canon/GERTECH_WORLD_LAYERS_ADDENDUM_2026-11-26.md) · [Game Task Register](GERTECH_GAME_TASK_REGISTER_2026-11-26.md) · [Scrolls / Art Direction](../design/GERTECH_SCROLLS_AND_ART_DIRECTION_2026-11-26.md).

This addendum does not supersede earlier dated test receipts or represent new engine tests. It preserves all existing source and save boundaries.
