# TO FAIRY / GERTECH — modular World Seed and save-memory instructions
**18 November 2026. Status: controlling design and migration policy; source implementation not runtime-verified.**

**Cross-system home (migration alignment, 2026-12-27):** The owner-reported Drive prototype lane for TO FAIRY is [02_Game_Prototypes / TO_FAIRY](https://drive.google.com/drive/folders/1khVMLkpdtYO6-IYYvG1-nJevlcK7tKbf). The [TO WORLD Cross-System Master Index](https://docs.google.com/document/d/1b5XVN35pfrMA8CfxtdQs3BubsJvyxOf3-2JOaoe4Vhk/edit) is the navigation bridge for Drive record locations and verification. This is a location pointer only: it does not merge TO FAIRY with TO DOG, replace this project's design authority, or claim a fresh runtime verification.


## TO FAIRY project identity and scope

TO FAIRY is an expanded project within TO WORLD, with its own identity, developing world, systems and applications. The name **Fairy** is intentional. Do not narrow the project because the word is widely used in generic fiction, and do not treat the name as a prompt to reduce the project to conventional fairy imagery.

TO FAIRY retains its own project identity while connecting to the shared TO WORLD seed. It is not a subordinate feature of TO DRAGON, Meta, a rendering pipeline, or another project. TO DRAGON is a comparison for the scale of project expansion, not a parent or authority over TO FAIRY.

The existing Godot implementation includes construction, growth, replication, power and save systems. Those systems demonstrate meaningful implementation work; they do not contain, define or exhaust the broader TO FAIRY project. This document records the World Seed and save/memory lane, not an exhaustive definition of every TO FAIRY system, application or expression.

Do not reduce TO FAIRY to a fairy character, sidekick, companion-only role, generic fantasy category, selection interface, or Meta UI label. The project may include characters and interfaces, but its scope is larger than any one of them.

## What was being explained, not newly invented
The TO FAIRY low-poly fantasy realm and a modular spacecraft are two presentations of the SAME mechanics. The World Seed generates an actually traversable 3D mass of constructible Platonic solids and rooms, not just vertices, Delaunay edges, or wireframe/lattice art. The generated mass is initially too large to move. A player must tumble/navigate out through its 3D rooms. A solver checks initial passability; human play attempts and times rate difficulty and reject excessive frustration. Then players mine and detach components, install mechanisms and power, rearrange real geometry, and make portions into spacecraft. Any removal/movement changes collision and may block the path back to dense central resources. The humans teach the fairies gears, electronics, digital circuitry and how to move their previously stationary spawners.

## Current executable foundation direction
A single initial WORKSHOP can physically fabricate/attach further 3D room modules and more buildable solids without a predetermined end; the world accumulates. Low-poly/cartoon physics are the feasible visual/gameplay abstraction for planetary/solar-system engineering, not a reason to remove construction consequences. The five Platonic solids require actual closed meshes, collision, distinct IDs, transforms, and meaningful ports. Graph data is subordinate support, never the only artifact. Detachable rooms, propulsion and spawner relocation are progression, not powers present on Day 1.

## Structural Grammar & Asymmetric Play

* **Unified Structural Grammar:** The placeable Platonic solid is not a decorative prop placed inside a separately built room. It is the environment's own structural vocabulary—the same unit forms both the traversable architecture and the constructible modules.
* **Asymmetric Simultaneous Interaction:** One participant may rearrange, detach, or reconfigure spatial geometry while other participants simultaneously inhabit and navigate the resulting structure.
* **Runtime Requirements Preserved:** All existing requirements for closed meshes, collision, distinct IDs, transforms, meaningful ports, topology validation, and passability remain mandatory.

## The SAVE FILE is the memory
Preserve original file bytes and stable world/entity/room/solid/spawner/part IDs; transforms, ports, topology, inventory, power/circuits, player/discovery state and events. Each feature is a real durable state transition; new events must never fabricate prior history. Before any rewrite import the last accepted build/save and perform versioned, reversible migrations. Never silently reset progress or overwrite user://pocket_gertrude_day01.json, user://gertech_worldseed_v1.json, or user://gertech_workshop.cfg.

The older Aqua Workshop worldseed_v1 JSON contains realm_id, vertices, edges, assemblies, tetras, inventory, equipment, event_log, next_ids and foundry_runs. Its model is distinct from the later Day 01 grid/door JSON. The v2 draft preserves original Day 01 JSON in a distinct new save and can hold copied older Aqua Workshop source as explicitly **unmerged** archived data; semantic integration of the old graph and physical 3D world is NOT done. No cross-world state conversion or source merge should be claimed until mappings are reviewed and tested.

## Execution and quality gates
1. Locate actual latest source and save bytes; preserve originals.
2. Distinguish explanatory history from explicit new work orders.
3. Implement the next minimal additive part in an isolated branch/copy; don't gut the previous game.
4. Show actual 3D geometry and effect, not mockups. Round-trip stable IDs and player changes through versioned save.
5. Test geometry, input, collision, links, inventory consistency and save migration IN GODOT; report static-only checks separately.
6. Promote only after acceptance and Godot runtime verification. Follow subsequent approved builds rather than regenerating Day 1.

Controlling World Bible: https://docs.google.com/document/d/1wiIjBtDvhunHwL7XHHaK-IFejjtd4SeIq-0z6vG7ofE/edit

Current orders: https://docs.google.com/document/d/1qHzHhlbDweQQrqcOT8rxuurhSO9SpKmRWs4iqY-CWzc/edit

Older TO FAIRY research: https://docs.google.com/document/d/1AcvfYaYAXq2HpUs4c0WE3dFybbsp_bIPkqnqgghYu7k/edit

Previous Godot build handoff is LEGACY source evidence, not the new TO FAIRY runtime. Its existing saved state and private assets must remain intact.
