# TO DOG / solar-winged android / Dragon relay / shared-map reference — Godot handoff
**Window ID:** CHATGPT-TO-DOG-SOLAR-DRAGON-SHARED-MAP-20261111  
**Filed:** November 11, 2026 (America/Los_Angeles)  
**Contents:** design notes, package/source comparison, and engine-probe evidence. **No gameplay or source-code changes were made in this update.**

## One current game and source location

Use the already-published [GERTECH Aqua Workshop source](../../godot/GERTECH_Aqua_Workshop/) and [current build handoff](../GODOT_CURRENT_BUILD_HANDOFF.md). The exact candidate was published to the existing source tree during this audit; it was not uploaded again or copied to another project path.

- Existing source publication: [5e1a697256377311239a267f777c1ad03717144d](https://github.com/IsekaiSensei/to-world-open-crew/commit/5e1a697256377311239a267f777c1ad03717144d).
- Source tree independently compared at commit **453107e10352882b854a2e90651d17bb2ea2dd09**. All **53 non-asset source/document/UID files** from the private ZIP match the corresponding GitHub Git-blob hashes exactly.
- Configured project: **Godot 4.7 / GL Compatibility**; main **res://scenes/workshop.tscn**; primary script **scripts/workshop.gd**.
- Authoritative graph: **WorldSeed 1.0**, **user://gertech_worldseed_v1.json**. The workshop inventory API delegates to the same ledger.
- Archive project root: **GERTECH_Aqua_Workshop/**. The local installation path was not supplied; do not substitute the older /home/deck/to-dog project for this one.
- [Private asset restoration manifest](../../godot/GERTECH_Aqua_Workshop/SOURCE_ASSET_MANIFEST.md). No original GLB or original cube texture was published in this review.

## Latest package actually opened here

| Package | Checksum / status |
| --- | --- |
| GERTECH_Aqua_Workshop_Premium_Graphics_First_2026-11-11.zip | SHA-256 **cc8c3ed6cb41ecac102715b06256ebb9630aeacb4507b6370822d8ca27124276** |
| Actual inspected size / entries | **1,534,914 bytes / 82 entries**; ZIP CRC PASS |
| Contents actually counted | **24 GDScripts, 2 scenes, 2 shaders**; code, generated textures and original meshes |
| Private complete package | [Existing Drive file](https://drive.google.com/file/d/1bYIhdn3Cvy39TXIXONGhS8sANoYdfsg_/view) |
| Earlier 09:54:53 ZIP | gertech_-_aqua_workshop_+_forge_loft_2026-11-11_09-54-53.zip; SHA-256 **91ad30f4e9516fe0da38f8978e71c8e79cef2d8d65dd0d2fa53a1688e5556411** — prior receipt, not independently reopened here |
| Intermediate visual/reset base | GERTECH_Modular_Crystal_Gold_Foundry_Reset_2026-11-11.zip; SHA-256 **8b8cf035f8d930348bd358730d5eb6f17f0c20d7a3793807c2cbbf1b6c73a09f** — intermediate package, not independently reopened here |

This is the newest accessible candidate found in the required records, not a claim to have discovered every newer private build. Original package and original assets remain unchanged.

## Dragon reference — this TO DOG meaning stays specific

In this handoff, **the Dragon is the metal power station** in the solar-wing / mine-energy design. The functional chain is:

**Solar-winged android collects sunlight → physical docking connection transfers available electricity to the Dragon station → Dragon manages generation/storage → directed beam reaches an exposed mine receiver → receiver converts the beam to electricity → cables distribute power underground to Rabbit digging equipment, pumps and charging points.**

The beam does not pass through opaque rock. The Dragon is working energy infrastructure in this TO DOG design, not a decorative mount and not a magic generator.

Keep this use of “Dragon” distinct from the Zodiac DRAGON archetype / Compile role, the CF-DRG-001 Crystal Block Dragon companion, the integrated Dragon Dyson relay, the CIV4 world-building Dragon, and the Dragon ruler in its separate realm. The shared word does not establish that these are one object or identity. See the [TO WORLD Dragon context and Zodiac construction record](../../canon/TO_WORLD_COSMOLOGY_FOUNDATION.md#dragon-is-used-in-many-places-and-forms--keep-each-context-intact).

## Related design context

| Topic | Actual output / status | Relevance to the current game |
| --- | --- | --- |
| Solar-winged metal android riding a Dragon power station | Selected visual/design concept, recorded in TO DOG r1 and the World Book; **no Godot implementation in this review** | Solar collection → station power management → exposed mine receiver → underground electric distribution to rabbit work equipment. Compare with the existing network/wing design material; no new relay gameplay is required now. |
| One reusable environment for film and game | Production/design method, TO DOG r2; **no forest .tscn, meshes or character animation built here** | The actual 3D level supplies rendered film views and the game uses the same geography, routes and landmarks. Transparent PNG animation and layered parallax are presentation options, not proof an image is a game mesh. |
| Gold lattice / cyan-channel geometry screenshots | Visual-reference intake only | Visible labels: Platonic Assembly, Kepler Packing, Voronoi Crystallization, Unified Infinite; initial group has no visible heading. A displayed 5×5 has 25 positions; repeated screenshots are not additional stages. No growth chart, character, GLB or 30-stage Godot animation is included in this record. Later chart work is not included in this record. |
| GERTECH naming origin | Naming history: Germanium-tech came first; Galactic Ether Relay Technology followed later. Source was read and linked into the World Book | Preserve naming history; do not rename game classes, paths, controls or existing characters. [Existing recovered subsection](../../canon/GERMANIUM_SILICON_SAMURAI_SUBSECTION_2026-11-08.md). |
| Production timing and transcript priorities | Historical November 8 production records already filed | This game handoff does **not** apply them as new film orders or override later owner production changes. No film-routing file was edited in this task. |

Earlier records, retained as source history:
- [TO DOG r1 / earlier design passages / QC](https://github.com/IsekaiSensei/chat.work.open.ai/blob/main/canon/TO_DOG_WORLD_VERSION_2026-11-08_R1.md).
- [TO DOG production r2 / exact owner source](https://github.com/IsekaiSensei/chat.work.open.ai/blob/main/canon/TO_DOG_PRODUCTION_15_MINUTE_SETTING_BLOCKS_2026-11-08_R2.md).
- [World Book](https://docs.google.com/document/d/1wiIjBtDvhunHwL7XHHaK-IFejjtd4SeIq-0z6vG7ofE/edit).
- The related design records remain the home for assembly, power/wing, integration, and asset details. This file is a technical receipt, not a second design index.

## Code and visual work present in the package

The Foundry visual pass is already in **graphics/foundry_cell_skin.gd**, **graphics/foundry_console_skin.gd**, and the drawing portion of **theme_foundry/forge_foundry.gd**. The Foundry README describes shape-coded blocks, ghost/active highlights, procedural console panels, hopper meters, chamber rails and output receipts. Its gameplay-unchanged assertion was not independently compared against the older 09:54 ZIP in this window.

The later presentation pass is in **graphics/premium_workshop_pass.gd**, **graphics/aqua_caustics.gdshader**, and the delivered **scripts/workshop.gd / project.godot**. It contains procedural boxes, cylinders, toruses, beams, batched fasteners, window gaskets, trusses, pipes, deck panels, vat braces, fixture housings, material settings and optional source-mesh displays. Metalness, roughness, ceramic/metal/crystal colors, normal/albedo textures, sky-derived environment reflection color, caustic highlights and soft lights are present as source. **Actual appearance, scale legibility, reflections, transparency and FPS were not visually verified here.** Quality profile 0–3 is source-present, default 3.

Only the existing Tetris Foundry is a documented playable minigame. Its 10×20 grid and inventory/result flow remain unchanged by this publication. Source output IDs include packed_block, stabilized_frame, forged_blank and scrap. The visor exchange uses 4 packed blocks + 1 forged blank. Other arcade docks are environmental placeholders.

The existing graph/modules, silhouette/tetra, stored assembly/event data, inventory and reset/save code were not modified. No new WorldSeed schema, Construction DNA adapter, module-port validator, inventory pool or save migration was implemented. [Existing project-side integration record](../GODOT_CROSS_WINDOW_HANDOFF_2026-11-11.md) and the current build handoff cover those contracts and outstanding work.

## Tests actually performed

| Check | Result / precise limit |
| --- | --- |
| Download full private candidate, compute SHA-256 and size | PASS; matches receipt |
| ZIP CRC / path safety | PASS; 82 entries; no bad CRC or path traversal |
| Existing tests/check_voxel_tetra.py | PASS: six nondegenerate tetras per occupied voxel; conforming shared faces across x/y/z neighbors; no nonmanifold shared triangle or artificial shared-face boundary |
| Published-source comparison | PASS: all 53 non-asset archive files match GitHub blob hashes at 453107e10352882b854a2e90651d17bb2ea2dd09; private original GLBs/source texture absent from that source tree |
| Installed executable | **4.6.3.stable.official.7d41c59c4**, not the configured 4.7 |
| Headless editor import, complete private copy | **FAIL — script parse error at res://scripts/workshop.gd:369**. Process exit 0 is not a pass; log contains the failure. Imports completing do not mean scene gameplay works. |
| Headless main-scene startup, two frames | **FAIL — same workshop.gd:369 parse error**, process exit 0; no successful workshop script initialization |
| Explicit WorldSeed check-only | **FAIL — res://worldseed/world_seed.gd:212**, process exit 1 |
| Godot 4.7 / GL rendered view / Steam Deck / FPS / Tetris interaction / save-load-reset roundtrip | **NOT RUN** |

Engine probes ran against an isolated extracted copy with an isolated XDG_DATA_HOME; the original ZIP, public source and owner's save data were not changed.

### Bugs found / fixes applied

Both recorded parser errors are **“Used space character for indentation instead of tab as used before in the file.”** The delivered main workshop mixes tab-indented functions with space-indented sample/reset code; WorldSeed mixes tabs with the reset body. The exact parser-reported function lines are 369 and 212 respectively. These findings are from Godot 4.6.3, not a claimed 4.7 test.

**No code fixes were applied in this review.** This update records the current source comparison and audit. Keep the exact tested snapshot attributable and coordinate a minimal indentation correction on the current branch; do not replace the workshop or rewrite its inventory/graph logic. Further errors can emerge after these initial parse blockers are corrected.

## Published evidence / files touched in this task

- Updated **game/GODOT_CURRENT_BUILD_HANDOFF.md** with the test status and this scoped receipt.
- Added **game/handoffs/TO_DOG_SOLAR_DRAGON_SHARED_MAP_WINDOW_2026-11-11.md**.
- Added evidence under **game/test_evidence/TO_DOG_SOLAR_DRAGON_WINDOW_2026-11-11/**: source_comparison.json, archive_manifest.json, godot_import_4_6_3.log, godot_startup_4_6_3.log, worldseed_check_4_6_3.log and geometry_check.log.
- The existing Godot source tree was **not changed or recopied**.

## Next engineering checks

1. Use the existing source folder and current branch; correct the two indentation blocks in a small coordinated change, then run the configured Godot 4.7 import/main scene. Preserve project functionality and source artwork.
2. After parsing succeeds, check Foundry gravity/rotate/hold/drop, output receipts, material accounting, the single WorldSeed ledger, save/reload and F9 reset/backup. Those gameplay checks remain unverified.
3. Inspect lighting, crystal/glass, source GLB scale and quality profiles on the actual target hardware. Keep graphics changes additive and separate from postponed gameplay and film work.
