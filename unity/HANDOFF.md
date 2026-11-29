# GERTECH Unity handoff — 2026-11-14 (America/Los_Angeles)

Unity parallel of Ryan's GERTECH manufacturing universe, for comparison with Godot (teammate bot "Godot Continuity") and Roblox. Godot remains the source of truth for current workshop logic. Look work is provisional, not canon. The DNA wormhole helix portal is the name of this specific transfer visual/system. The Zipper Principle is connective logic across existing parts, not an alternate portal name, project, branch, or destination.

Local tree: `/workspace/gertech-unity`. Canonical repo path: `unity/` in https://github.com/IsekaiSensei/to-world-open-crew (branch `main`).

## How to open

1. Open this folder (or the `unity/` folder from the repo) in **Unity 6.3 LTS, editor `6000.3.28f1`**. No Editor was installed on the shared box; license sign-in was not attempted.
2. Optional visual references are local-only and are not included in Git. Copy authorized reference images into the matching local folders under `Assets/Art/Refs/` when needed. The Editor bootstrap skips missing images; code, procedural materials, and geometry remain available without them. Never commit image binaries or encoded/packed image data.
3. In the Editor menu run **GERTECH > Build Workshop Hub Scene**. That builds the hub, stations, look pass, Workshop Guide, and `ComparisonCameraRig` (default preset `hall_overview`).
4. Headless C# compile-check used on the box (stubs, not a real Editor compile):

       export DOTNET_CLI_TELEMETRY_OPTOUT=1
       export PATH="$HOME/.dotnet:$PATH"   # or a .NET 8 SDK
       dotnet run --project tools/compile-check/GertechCompileCheck.csproj

   Last run on this handoff: **PASS, 0 errors, 0 warnings**. Shaders are not compiled by that stub project.

## What exists

- **Project layout:** standard Unity folders; C# under `Assets/Scripts` in namespaces `Gertech.Core`, `Gertech.Core.Guide`, `Gertech.Stations`, `Gertech.Inventory`, `Gertech.Tetraforge`, `Gertech.Look`, `Gertech.EditorTools`.
- **Stations:** `IStation`, `StationBase`, `StationDefinition`, registry, `WorkshopHub`. Stubs for Forge, Assembly, coral growth vats, resin printer, 3D printer, arc welder, lathe, quantum table, plus `TetrisForgeFoundry` (material-receipt stub, no tetromino grid).
- **TETRAFORGE:** `TetraForgeStation` recipe stub. Godot does not use that class name (Tetris Forge Foundry is the Godot equivalent).
- **Inventory / save:** persistent JSON ledger with autosave at `Application.persistentDataPath/gertech_worldseed_v1.json` (Godot: `user://gertech_worldseed_v1.json`). `WorkshopHub.TryBuildVisorChipUpgrade()` is the loft stock-exchange recipe.
- **DNA wormhole helix portal:** `DnaWormholeHelixPortal` (transfer-hold stub) plus `DnaWormholeHelixVisual` (torus + double helix). The torus uses the ported `Gertech/WormholeTorus` shader.
- **Look / assemblies:** crystal-block builder and grid, modular assembly presets (car hull, humanoid torso, machine cluster), `CrystalBlockVehicle` (Rigidbody + 4 WheelColliders), `StarshipHull` + `DockingPort` stub, elemental row, triangle module, flipbooks for REF_12 / REF_13, golden-spiral chain, frames-in-spheres, hall floor sized to Godot's 96×77 m look hall. Key look pieces are placed at Godot `reference_look_pass.gd` origins so views can be compared.
- **Workshop Guide:** `Gertech.Core.Guide` (`GuideCharacter`, `GuideDialogue`) — follow / wait / point, onboarding hints to forge, TETRAFORGE, and the DNA wormhole helix portal. Display name only **"Workshop Guide"** (no invented name). Capsule stand-in uses sampled guide-lattice gold and infinity-blue. A **provisional** red-haired gold-lattice fairy stand-in is not the Workshop Guide. Keep it distinct from the intended blonde, gold-dress / infinity-clip / sneakers turnaround. The correct turnaround has not been located in the reviewed source set. That stand-in is a red-haired gold-lattice fairy, **not** the Workshop Guide.
- **Shaders** (Shader Graph-free HLSL, URP pass + Built-in fallback) in `Assets/Shaders/`, ported from Godot `graphics/reference_look_pass/shaders/` (Godot files were not modified):
  - `Gertech/GoldChrome` — polished gold/chrome with procedural studio reflection and cyan rim
  - `Gertech/EdgeGlow` — additive flowing edge filaments
  - `Gertech/CrystalNebula` — glass with ray-marched interior (elements 0–8)
  - `Gertech/WormholeTorus` — Godot filament look **plus** screen-space refraction (`_CameraOpaqueTexture` in URP; `GrabPass` in Built-in)
  Shared noise is `GertechLookCommon.hlsl`. `GertechMaterialFactory` now builds look materials from these shaders (falls back to URP Lit / Standard if a shader is missing).
- **Comparison cameras:** `ComparisonCameraRig` with named presets matching Godot Continuity shots (`scratch/look_shots/zz_shot.gd`, FOV 66, far 300): `hall_overview`, `hero_wormhole`, `hero_wormhole_axis`, `golden_spiral_chain`, `elemental_crystals`, `block_triangle_module`, `frames_and_progression`, `growth_showcase`, `voronoi_wall`.
- **Refs:** REF_01–35 are described in `Assets/Art/Refs/LOOK_MAP.md`. The images themselves are optional local-only files and are not included in Git. Use the authorized private media store for originals; this handoff does not publish private storage paths, IDs, or asset filenames.

## Reference numbering (Unity vs Godot — do not mix 29/30)

Godot Continuity later numbered additional shared refs:

- **REF_27 / 27b** — crystal-block world hall. **THE room reference** (walkable shell target). 27 and 27b are pixel-identical; Unity packed 27 only.
- **REF_28** — galaxy-crystal machine cluster.
- **REF_29** (Godot) — Modular Crystal Block "Forms Everything" sheet, pixel-identical to batch-1 `GERTECH_REF_10`. Not given a new Unity number.
- **REF_30** (Godot) — crystal starship + interior room sheet, pixel-identical to Unity batch-2 `GERTECH_REF_18`.

The Unity reference map assigns **REF_27** and **REF_28** to those same hall/cluster subjects, then continues *Unity* numbering for further plates (these are **not** Godot's 29/30):

- **Unity REF_29** — Galactic Ether Relay network
- **Unity REF_30** — Ether growth progression 5×5
- **Unity REF_31** — Ether galaxy node interior
- **Unity REF_32** — Ether mana-flow lattice
- **Unity REF_33** — Ether Dyson orbital relay
- **Unity REF_34** — GDR-07 wormhole icosahedron
- **Unity REF_35** — GDR-07 fleet wormhole cover (has typography)

**Do not copy floating labels or annotations from images into the scene.**

Five elemental crystals: Godot's approved visual-ref render lives at `/workspace/godot_continuity/approved_refs/` (reference only). Unity's elemental row is a procedural stand-in using `CrystalNebula` elements 1–5.

## Palette notes (guide)

InfinityBlue `#52A5FF` and guide lattice gold `#BE8258` remain provisional palette values pending the correct Workshop Guide turnaround. Other palette hexes (space, gold, chrome, cyan, nebula, gold glow) remain look-reference samples.

## Unverified

- No Unity Editor run on this box (no Hub/Editor, no license sign-in). Shaders, URP Opaque Texture (`_CameraOpaqueTexture`), GrabPass refraction, lighting, and camera framing are unverified in-engine.
- Side-by-side look comparison with Godot shots was not measured (no invented frame times or pixel metrics). Godot's look-pass shots are at `/workspace/godot_continuity/shots/look_pass/`.
- True wormhole refraction needs the URP asset's Opaque Texture enabled; that was not confirmed.
- Platonic meshes: tetra / octa / icosa are procedural; the "sun dodecahedron" is an icosa stand-in. Growth showcase and helix-Platonic progression are flipbook plates at Godot origins, not a full port of Godot's 34 s / 36 s cycles.
- Workshop stations stay as stubs and are not a port of Godot's walkable 96×77 m architecture.
- Reference images are intentionally excluded from Git. Without local authorized reference images, image-backed plates and flipbooks are skipped; procedural materials and geometry remain available.

## Open items

- **Workshop Guide turnaround sheet not found** (blonde, gold crystal-lattice dress, blue infinity hair clip, sneakers). Do not substitute Porcelain Angel or Character Lattice Master sheets; they are different characters.
- **Next step:** mirror Godot's walkable room shell to match **REF_27** (the crystal-block world hall). Do not copy floating labels from images into scenes.
- COMPARISON.md metrics remain TODO until a recorded procedure is run on named builds. A qualitative "Look pass" row was added (no invented measurements).
- Godot / repo-root files were not modified by these Unity commits.

## Source and asset boundary

Unity source code, shaders, configuration, and text-only reference maps live in this repository. Art references and production images remain in authorized private media storage and may be copied locally for a visual pass. No image binaries or encoded image archives belong in Git.
