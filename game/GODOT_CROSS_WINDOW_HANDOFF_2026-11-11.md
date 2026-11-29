> **HISTORICAL GAME DESIGN / CROSS-WINDOW RECORD — 11 NOVEMBER 2026.** The current public code baseline and verification status are maintained in [GODOT_CURRENT_BUILD_HANDOFF.md](GODOT_CURRENT_BUILD_HANDOFF.md) and [GERTECH_GAME_TASK_REGISTER_2026-11-26.md](GERTECH_GAME_TASK_REGISTER_2026-11-26.md). This file preserves the November 11 source-backed design proposals below; it is not a current build receipt, implementation order, asset download list, or film prompt. Private archive names, file IDs, hashes, URLs and asset filenames are intentionally excluded from this public record. Film production is routed separately.

> **NOV 11 PROJECT UPDATE — CURRENT GAME FOCUS:** Graphics-first playable Aqua Workshop / Forge Loft. Preserve existing minigame behavior, inventory, WorldSeed, player controls and save/reset. No new minigames are added to the core graphics/verification pass. The separately authorized isolated Breakout prototype in [issue #13](https://github.com/IsekaiSensei/chat.work.open.ai/issues/13) remains an add-on only and is not merged into the current game. All other minigame, coral-idle and swarm-automation concepts remain deferred/design-only. Keep film separately routed. [Full graphics-first and eventual game learning / distributed production direction](GERTECH_WORKSHOP_GRAPHICS_FIRST_OWNER_DIRECTION_2026-11-11.md). Godot runtime verification remains a separate task.

# GERTECH Godot — source inventory and integration notes
**Date:** November 11, 2026 · **Status:** historical source reference; no code merge or Godot engine test recorded

## Purpose
This record consolidates the November 11 Godot package, related design records, asset files, and technical checks. A package receipt establishes archive contents, not a successful engine run. Keep every feature tied to its actual source path and test result.

## 1. Actual current package

**Project:** GERTECH / Aqua Workshop + Forge Loft, also discussed as Godot Import Troubleshooting.

[Actual inspected-project ZIP receipt on issue #12](https://github.com/IsekaiSensei/chat.work.open.ai/issues/12#issuecomment-6803347333):
- User-supplied filename: gertech_-_aqua_workshop_+_forge_loft_2026-11-11_09-54-53.zip.
- SHA-256: 91ad30f4e9516fe0da38f8978e71c8e79cef2d8d65dd0d2fa53a1688e5556411.
- Actual archive: 76 entries; ZIP CRC PASS; Godot 4.7 GL Compatibility project; project root GERTECH_Aqua_Workshop; main scene scenes/workshop.tscn; main workshop script scripts/workshop.gd.
- Contents: 20 GDScripts, 2 scenes, 6 GLB meshes, workshop explorer, inventory, 10×20 Tetris Forge/Foundry, and WorldSeed vertex/edge/assembly/rendering, lattice, silhouette/tetra systems. Source-package evidence; **no Godot runtime launch confirmed**.
- Per README, **only the Tetris Forge is implemented as a playable minigame**; Dig Dug, Breakout, Frogger, Asteroids, Space Invaders and Mouse Maze have environmental docks, not full playable loops. Material output includes packed_block, stabilized_frame, forged_blank and scrap; stock-exchange upgrade costs **4 packed blocks + 1 forged blank**.
- User asked for a richer script-drawn 3D workshop: Godot procedural boxes, beams, cylinders, toruses and crystals should support more detailed glass/metal/crystal materials, color variants, true roughness/reflections, improved scale/lighting, and stable modular nodes. Also flagged **molds/pour and ceramics/clay** as manufacturing systems to retain in design. Do not change the existing Tetris behavior to improve appearances.
- The earlier 31-entry prototype and other dated archives are **historical packaging records**, not current source authority. The current Aqua Workshop code is now present at [godot/GERTECH_Aqua_Workshop/](../godot/GERTECH_Aqua_Workshop/) and is documented in [GODOT_CURRENT_BUILD_HANDOFF.md](GODOT_CURRENT_BUILD_HANDOFF.md). The separate 19-GLB construction-mesh packet is a conversion-input set, not the current workshop's omitted binary assets and not a tested Godot package. Compare the actual local project with the current GitHub source before any replacement or merge.

## 2. November 11 design records and technical proposals

A. **Doors We Carry, probes, dual Tetris, production and JezzBall**: The related design packet contains a proposal. Details: inventory squares are existing connected pocket doors, probes carry starter pockets for self-replicating factory construction with material accounting; ASTER-ORES + DIG DOG → breakdown → shake table → bubble sort → Tetris Foundry → DOGIEPRESS → robot dog → resource return loop; ordinary Tetris production unchanged, proposed salvage recovery and encrypted recovery use prefilled rows and one-claim items; copied-brain robotic chassis; JezzBall creates sealed spatial compartments rather than free materials; Tower Catch booster precision recovery; helpers only if they produce a measurable WorldSeed result. Status: **PROPOSAL**, not code.

B. **Cube / Platonic puzzle rooms**: [Design packet](../garden/drops/2026-11-11-platonic-solids-puzzle-rooms.md). Five solids: tetrahedron, cube, octahedron, dodecahedron, icosahedron; 4/6/8/12/20 face-port exit patterns; visual crystal/gold lattice, puzzles, **no horror or lethal traps**. Status: Garden **rough proposal**, no new tscn/GLB/validated template.

C. **Upgrades, ZIPPER and networks**: [Godot merge map](../garden/drops/2026-11-11-godot-merge-map.md). Connect older upgrade packets, Galactic Ether Relay / ZIPPER SEND actions, spawn points, portable equipment and world transitions to existing GAME_STANDARDS and UNIVERSAL_GAME_SCHEMA. Status: **proposal**, not schema-valid code or committed gameplay.

D. **Asset inclusion audit**: [private source reference withheld]. Copy verified 19 GLB cubes/gold-joint sources to an isolated Godot import test, preserve the finished game; World Seed HTML and Fairy images are references, NOT Godot meshes. No new geometry was made in this pass.

E. **Graphics import/testing task**: The available task record shows an import/testing assignment, but no confirmed completed import or engine launch.

## 3. Owner-private GERTECH mesh packet — source input, not a tested Godot package

The November 11 audit reported a separate owner-controlled GERTECH construction-mesh packet containing **19 GLB meshes**, preview images and a modular concept sheet. This is a conversion-input set only. It is distinct from the original binary assets omitted from the public Aqua Workshop source mirror; do not combine the two inventories or assume that the 19-mesh packet is already inside the current game.

The proposed next test was an isolated Godot preview scene with a source manifest, measuring scene-vs-MeshLibrary suitability, collisions, scale and import behavior. **No successful Godot import, MeshLibrary bake, collider validation, in-engine scale check or WorldSeed instancing is established by this record.** The 19-mesh packet is not a tested Godot package and is not an implementation receipt.

Private archive names, file IDs, checksums, folder paths and download URLs are intentionally omitted from this public repository under the November 29 preservation boundary. Do not reconstruct missing assets from old filenames or publish original art. Use owner-controlled source storage only through the assigned private-source steward and owner authorization.

## 4. One game's feature list: existing vs proposed

**Keep current runtime first:** 3D Aqua workshop/Forge Loft, main GDScript scene, inventory and Tetris Foundry receipts, existing six GLBs, modular WorldSeed graph. Proposed aesthetic pass: deeper script-based gold lattice, crystal/glass, colored metal, ceramics/clay, molds/pour, believable scale and reflections while preserving modular nodes, user selected source visuals and functional controls.

**Known verified source geometry:** 19 GLBs (part cubes, connectors, rail, conduit, bracket, manifold, reactor plus assembled/stage views) are downloadable **source inputs**. Compare by name/hash against the six already in the current ZIP before importing only missing items; isolated scene, manifest and engine test required.

**Use or test as additive modules, NOT implicit implementation:**
1. Dual-mode Tetris salvage/encrypted recovery without breaking working production, inventory, or foundry_runs semantics.
2. DOGIEPRESS and actual material manufacturing chain (ASTERORES / DIG DOG / breakdown / shake table / bubble sort / foundry), robot dog fabrication from legitimate starter stock, receipts and copied-brain installation.
3. Pocket-door item identity and finite von Neumann probe bootstrap, explicitly paid material/energy and world-local transitions. Filed line: “The inventory is not where you keep your things. It is where your things keep their worlds.”
4. One-board spawn placement rules: chess roles are AI deployment metaphor, atomic resource/route/energy/cooldown checks, no free units, no queen boss automatically at the gate.
5. **Separate plasma smelting from kerf cutting.** Plasma arc smelting/melting is a heat-driven material conversion/refining operation; kerf cutting removes material along a planned path. For cutting, kerf is the cut width/material volume removed; the resulting gap is the kerf groove/channel; separated offcuts are distinct recoverable pieces, and kerf loss must be accounted for. Owner's “kerf Aether network / kerf of ley lines / life makes life” idea is a **DESIGN proposal**: a cut groove may serve as a physical route or trace for a Leyline/Ether conduit, but it is not automatically a live network link. Activation requires valid registered sockets/ports, compatible channels, energy/flow and a saved WorldSeed connection; only eligible activated world-local nodes may become spawn points. “Life makes life” means a later node is built from accounted input material and energy, not free-spawned. Keep Ether/Gate/WorldSeed infrastructure distinct from Orbital trajectories per [Orbital Network Design](../design/GERTECH_ORBITAL_NETWORK_DESIGN.md); relevant existing references are the [Ether Network packet](../garden/drops/2026-10-31-ether-network-upgrade-packet.md), [Spawn Point Network packet](../garden/drops/2026-10-31-spawn-point-network-upgrade-packet.md), [Godot merge-map proposal](../garden/drops/2026-11-11-godot-merge-map.md), and [universal game standards](../GAME_STANDARDS.md). DESIGN ONLY; no schema or implementation claim.
6. **JezzBall + Boids exploration (not merged).** The Boids simulation requested in this window uses separation, alignment and cohesion, with cursor avoidance/scatter and live sliders for each rule weight, population and speed. An exploratory JezzBall-style mode could use the flock as the moving population/hazard while the player partitions safe space. This was a question/proposal, not an approved implementation. Keep this distinct from JezzBall's wafer-dicing use below and from its separate compartment-sealing mechanic; share generic 2D partition code only if independent tests justify it. Boids may also serve as a visual dynamics test for satellite/robot swarms.
7. **Ultimate grayscale, customer-spec metal-finishing minigame.** Finish an allocated metal part from rust/corrosion or raw stock through cleaned, brushed, satin, polished and mirror-like states to meet a customer-specified surface target. Evaluate roughness, directional scratch pattern, reflectivity and defects/tolerances. Communicate grades through grayscale value, silhouette, texture, symbols/numbers and labels, never a color-fill task or hue-only grading. Input/output quantities, process tolerances and acceptance receipts remain unspecified.
8. Optional Platonic-solid puzzle rooms, optional Immortal Snail mech avatar; do not force either into the Saturn or existing characters.
9. Dyson-inspired **single multifunctional gold-lattice wing** design and autonomous satellite maintenance/android progression. **Timeline conflict to preserve, not silently resolve**: November 8 alignment forbids near-term Dyson spheres or interstellar probes over a 10–100-year solar-system arc, while later owner-led future modules explore Dyson/swarm. Treat future work as separate stage until explicit reconciliation.
10. Source silhouette + typed translucent cubes + gold joints + persistent WorldSeed graph; repair/assembly events, optional tetra volume and versioned DNA↔graph adapter. **Visual/Delaunay edges do not become physical links until ports validate**.

## 5. Project integration order for the actual Godot work window

1. **DO NOT restart the game.** Open current user-supplied actual Godot project or an even newer version. Check project.godot, scenes/workshop.tscn, scripts/workshop.gd, 10×20 Foundry, existing 6 GLBs and current WorldSeed before accepting changes.
2. Read this handoff together with the [current game task register](GERTECH_GAME_TASK_REGISTER_2026-11-26.md) and [current build handoff](GODOT_CURRENT_BUILD_HANDOFF.md). The former living brainstorm was intentionally removed from public main; its last complete snapshot is [read-only at commit 7f6307](https://github.com/IsekaiSensei/chat.work.open.ai/blob/7f6307fedb48ca603448672cc854014a503f98af/brainstorm/GERTECH_SHARED_BRAINSTORM_2026-11-10.md). Do not append to, restore or recreate the deleted brainstorm path. Treat the snapshot as historical source only, not current orders; use this handoff and task register for active game proposals. Build an ALREADY BUILT / MISSING / PROPOSED inventory from accessible current source files only.
3. Keep the user's current priority: strengthen **native Godot scripted graphics**, scaling, glass/metal/crystal/ceramics, while retaining modular node data and the existing game. Do not overwrite in-progress files without checking the current source.
4. Test copies of only the missing GLB sources in isolation, with documented Godot version, scale/material/mesh/collider evidence. Never publish private GLB art publicly.
5. Each new mini-game/station must connect input material → operation → output receipt → saved WorldSeed state. Do not add unrelated minigames or invent inventory.
6. Keep film production separate. Do not restate or derive a film vehicle route from this game handoff. Use the current film-only routing in [the coordination repository's META.md](https://github.com/IsekaiSensei/chat.work.open.ai/blob/main/META.md); this game file is not a Meta prompt source.
7. Current push/receipt is documentation only. Actual Godot engine launch and merged features must be logged as separate verified statuses.

## 6. Communication status and coverage limit

This is a historical November 11 source review, not a complete transcript or a current asset-location record. A reference or message is not proof of implementation; current source files and actual engine tests determine what works. Private source material remains outside public GitHub. This ChatGPT handoff does not authorize or perform Drive operations.


## 7. Package and visual-patch history — superseded by the current build handoff

Earlier November 11 notes described an isolated visual-only Foundry patch and several package corrections. Those are historical lineage, not active download instructions. The current GitHub source baseline, later label correction, indentation-repair commits, and verification limits are consolidated in [GODOT_CURRENT_BUILD_HANDOFF.md](GODOT_CURRENT_BUILD_HANDOFF.md). Do not use this dated handoff to select an old archive or claim a successful Godot runtime test.

## 8. Semiconductor packaging manufacturing reference — November 11, QC updated November 29

The owner supplied an October 30, 2026 video about AMD EPYC, chiplets, advanced packaging and Arizona semiconductor manufacturing. Keep three manufacturing roles distinct:

- **AMD** designs EPYC processors and works with external manufacturing partners. AMD's May 21, 2026 announcement says 6th Gen EPYC “Venice” entered a production ramp on TSMC's 2 nm process in Taiwan, with future plans to ramp at TSMC Arizona. Do not describe this as an AMD-owned wafer fab.
- **TSMC Arizona** is front-end wafer fabrication. TSMC's June 4, 2026 shareholder-meeting minutes report Fab 1 entered high-volume production in 4Q 2024, Fab 2 was expected to enter high-volume manufacturing in 2H 2027, and Fab 3 construction had begun in 2025.
- **Amkor Arizona** is a separate back-end advanced-packaging and test campus, not the same facility as TSMC's wafer fab. Amkor's October 6, 2025 announcement expected first-facility production in early 2028. Its September 8, 2026 Phase 2 announcement expanded the planned campus to approximately 93,000 m² of cleanroom space and described Phase 2 construction beginning in late 2027 with completion expected by the end of 2029. Reuters reported Amkor was working with AMD on advanced packaging in May 2026; do not infer that every EPYC package will be assembled at the Arizona campus.

**Manufacturing/game implication:** a future electronics station could represent die placement, known-good-die selection, interconnect/bonding, substrate/ceramic, thermal management and package-level test. Keep this separate from plasma arc smelting and ordinary metal kerf cutting. Research references:
- [AMD — EPYC Venice production ramp / TSMC 2 nm](https://ir.amd.com/news-events/press-releases/detail/1287/amd-announces-production-ramp-of-next-generation-amd-epyc-processor-venice-on-tsmc-2nm-process-technology)
- [TSMC 2026 shareholder-meeting minutes — Arizona fab status](https://investor.tsmc.com/sites/ir/shareholders-meeting/2026-06-04/2026AGM_Minutes_wmn_0.pdf)
- [Amkor — first Arizona advanced packaging/test facility and 2028 production target](https://ir.amkor.com/news-releases/news-release-details/amkor-technology-breaks-ground-new-semiconductor-advanced)
- [Amkor — September 2026 Phase 2 expansion](https://ir.amkor.com/news-releases/news-release-details/amkor-technology-announces-phase-2-arizona-advanced-packaging)
- [Reuters — Amkor working with AMD on advanced packaging](https://www.reuters.com/world/asia-pacific/amkor-working-with-amd-advanced-packaging-after-acquiring-more-land-arizona-2026-05-21/)

This is a research pointer and design proposal, not a Godot implementation or a claim that the supplied video was independently viewed.

## 9. JezzBall wafer-dicing station — owner proposal

**Owner November 11:** “Cut wafers into chiplets / Precision kerf-cutting minigame jezzball.” **PROPOSAL, not implemented Godot code.**

Use a JezzBall-style line/partition mechanic to model precision wafer dicing along **pre-patterned dicing streets**. The wafer already contains separately patterned dies; the cut separates those dies and does not manufacture circuitry or invent chiplet functionality.

Candidate process loop:
1. Map the wafer and die grid; identify permitted dicing streets.
2. Plan cut paths and control kerf width, alignment and cut sequence.
3. Manage stylized tool heat/vibration and avoid cracks, chipping or damaged die edges.
4. Inspect separated dies and classify usable/damaged parts; electrical test and known-good-die selection are later quality gates.
5. Sort accepted dies into batches for precision placement, interconnect/bonding, substrate and thermal packaging, then package-level testing.
6. Record accepted dies, rejects, scrap and process receipts in the appropriate game state.

**Terminology and boundary:** kerf is the width/material volume removed by the cut; the resulting gap is the kerf groove, and offcuts/rejected dies are separately accounted outputs. Semiconductor wafer singulation is not a steel plasma torch or the plasma-arc smelting process. Do not merge the wafer-dicing station with the separate JezzBall compartment-sealing idea or the Boids flocking proposal. Generic 2D partition code may be shared only if independent tests justify it.

Preserve the existing TETRAFORGE production, one authoritative inventory, current saves and controls. No new inventory keys, yields, package recipes, schema migrations or integration are authorized by this proposal. Compare the current GitHub source before any code work.

## 10. Structural blue and prism-inspired photonic materials

**Owner Nov 11 direction:** Structural color like bluebirds/blue jays, plus a previously shared but **unverified** YouTube Short (https://www.youtube.com/shorts/L9nAydw4O5Q). Blue structural coloration in many bird feathers comes from nanoscale keratin/air structures that selectively scatter light; melanin can absorb stray wavelengths and improve saturation. This is not simply pigment blue, but it is also not accurate to say every blue feather contains no pigment. Prism color separation is dispersive refraction; feather structural blue is not merely a tiny glass prism. The earlier note's Cornell, Smithsonian and research citations remain the supporting sources.

**Additive design/reference:** Candidate non-iridescent structural blue on synthetic wings, membranes/crystal-and-gold lattice and inspection machinery; distinguish angle-dependent iridescent thin-film/photonic variants from pigment and PBR metal roughness used by the grayscale finishing station. If useful, model as **shader/material metadata** (pigment vs structural blue vs iridescent) with stable part IDs and measured visual QC. Godot shaders would be approximations, not physically resolved nanoscale pore geometry. Keep high-contrast/shape labels, and never make color perception the only puzzle clue. No new mesh, code merge, art overwrite, Godot shader test or confirmed viewing of the Short is claimed. This cross-window handoff is the currently located public source record for the November 11 structural-color note. No separate project research-record file for this note was found in the current repository.
