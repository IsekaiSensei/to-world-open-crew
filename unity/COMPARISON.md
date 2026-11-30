# GERTECH manufacturing universe — Unity vs Godot vs Roblox

Source-level comparison of the Unity scaffold in this folder, the current Godot Aqua Workshop source tree, and the existing Roblox Rojo port. This is not a claim that the three engines share one runtime or one universal save.

**Do not invent measurements.** Leave cells as `TODO` until a recorded procedure has been run on named builds. Dates and engine versions below the tables should be filled in at measurement time.

## Builds under comparison

| Engine | Project / path | Version / commit | Date measured | Notes |
|---|---|---|---|---|
| Unity | `unity/` in this repository | Unity 6.3 LTS target `6000.3.28f1`; build commit TODO | TODO | C# scaffold; stub compile-check reported PASS in Unity handoff; no Unity Editor/runtime run verified |
| Godot | `godot/GERTECH_Aqua_Workshop/` in this repository | Godot 4.7 target; exact runtime build TODO | 2026-11-29 source handoff | Current public source tree; source-level status documented, Godot editor import and runtime remain unverified |
| Roblox | `IsekaiSensei/gertech-roblox` (Rojo project) | Rojo 7.4; exact Roblox Studio version TODO | 2026-11-30 status update; baseline handoff 2026-11-14 | Luau source and pure tests exist; Studio/runtime not run; image slots empty and visual assets local-only |

## Primary metrics

Define the procedure in the "How to measure" column before filling results. Use the same task, scene, and hardware for all three engines when possible.

| Metric | How to measure | Unit | Unity | Godot | Roblox | Hardware / notes |
|---|---|---|---|---|---|---|
| Iteration speed | TODO (example: time from "add a new station type" to seeing it run in Play / Run) | TODO | TODO | TODO | TODO | TODO |
| 3D tools | TODO (example: time or step count to import a workshop mesh, assign a material, and place it in the hub) | TODO | TODO | TODO | TODO | TODO |
| Physics | TODO (example: stability, step time, or feature check on a named body / joint setup) | TODO | TODO | TODO | TODO | TODO |
| Vehicles | TODO (example: time to stand up a driveable workshop vehicle and a single handling check) | TODO | TODO | TODO | TODO | TODO |
| Docking | TODO (example: time or reliability to dock two modules / a vehicle at a workshop intake dock) | TODO | TODO | TODO | TODO | TODO |

## Optional supporting metrics

Add rows only when a procedure exists. All values start as TODO.

| Metric | How to measure | Unit | Unity | Godot | Roblox | Notes |
|---|---|---|---|---|---|---|
| Cold project open | TODO | seconds | TODO | TODO | TODO | |
| Enter Play / Run | TODO | seconds | TODO | TODO | TODO | |
| Script compile / reload | TODO | seconds | TODO | TODO | TODO | |
| Package / export build | TODO | seconds | TODO | TODO | TODO | |
| Local save/load round-trip (per engine; not universal backpack) | TODO | pass/fail + time | TODO | TODO | TODO | Godot local WorldSeed: `user://gertech_worldseed_v1.json`; Unity local JSON: `Application.persistentDataPath/gertech_worldseed_v1.json`; Roblox uses its own DataStore. No cross-engine save has been verified. |

## Module parity (not a performance score)

Source-level checklist, not a runtime certification. `GAME` = gameplay code exists in the source record, runtime not independently verified; `SRC` = supporting source/API exists, runtime not independently verified; `STUB` = stub/placeholder; `ENV` = environmental/set-dressing only; `N` = not present as a named module; `TODO` = not inspected.

| Module | Unity (`unity/`) | Godot Aqua Workshop (current source handoff 2026-11-29) | Roblox (`gertech-roblox`) |
|---|---|---|---|
| Workshop hub | SRC (`WorkshopHub`; Editor unverified) | SRC (`scripts/workshop.gd`; walkable 3D source, runtime unverified) | SRC (`HubBuilder`; Studio unverified) |
| Local inventory / save (not universal backpack) | SRC (local JSON ledger; runtime unverified) | SRC (`WorkshopInventory` + local `WorldSeed` JSON; universal backpack not integrated) | SRC (Roblox DataStore implementation; Studio unverified; not a cross-engine backpack) |
| Forge | STUB (`ForgeStation`) | GAME (TETRAFORGE / Tetris Forge Foundry source logic; runtime unverified) | GAME (TETRAFORGE Luau source; Studio unverified) |
| Assembly | STUB (`AssemblyStation` timer job) | SRC (`SeedAssembly` WorldSeed resource graph; not a timer station) | TODO (not independently checked) |
| TETRAFORGE (named) | STUB (`TetraForgeStation` recipe stub) | N as a named class; the playable-source system is Tetris Forge Foundry | GAME (TETRAFORGE source; Studio unverified) |
| Tetris Forge Foundry | STUB (material-receipt stub; no tetromino grid) | GAME (`forge_foundry.gd` + `tetromino_grid.gd`; runtime unverified) | GAME (port of falling-block system; Studio unverified) |
| Coral growth vats | STUB | ENV (Biomineral Foundry room; no vat script) | ENV (set dressing) |
| Resin printer | STUB | ENV (Fabrication Array) | ENV (set dressing) |
| 3D printer | STUB | ENV (Fabrication Array, six vats) | ENV (set dressing) |
| Arc welder | STUB | N as a named script | ENV (set dressing) |
| Lathe | STUB | N as a named script | ENV (set dressing) |
| Quantum table | STUB (timer + description) | N as a named script (described in owner canon / World Book) | SRC (hub representation; gameplay/runtime unverified) |
| DNA wormhole helix portal | STUB transfer hold + visual | ENV (DNA chamber / visual aperture; no transfer API verified) | SRC (portal source exists; Studio/runtime unverified) |
| Loft stock exchange / visor chip | SRC (`TryBuildVisorChipUpgrade`; Editor unverified) | SRC (K-key source path; runtime unverified) | SRC (source implementation; Studio unverified) |
| WorldSeed lattice / tetra mesher | N | SRC (`worldseed/`; runtime unverified) | SRC (source exists; Studio unverified) |
| Intake docks (Mouse Maze, DIG DOG, Breakout, Frogger, Asteroids, Space Invaders) | N | ENV (placed/routed docks; game loops not implemented in this source baseline) | ENV (docks/set dressing; game loops not verified) |
| Vehicles | N | TODO | TODO |
| Docking (physical) | N | TODO | TODO |

## Procedure log

Record each measurement run here (date in America/Los_Angeles, operator, build hashes, raw notes). Do not backfill.

| Date (PT) | Metric | Engine | Result | Raw notes / link |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |

## Look pass (qualitative — not a measured metric)

| Topic | Godot (current source tree) | Unity (this tree) | Roblox | Notes |
|---|---|---|---|---|
| Look pass | Godot source: `godot/GERTECH_Aqua_Workshop/graphics/reference_look_pass/`; the prior external shot-capture directory is not part of this repository and is not treated as a current deliverable. | Unity source: `unity/Assets/Shaders/` and `ComparisonCameraRig`; shader compilation and Editor rendering remain unverified. | Roblox: TODO | No side-by-side pixel or frame-time measurements were taken. Do not invent numbers. |

