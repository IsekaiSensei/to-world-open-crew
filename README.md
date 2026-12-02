# TO WORLD — ONE SHARED WORLD

**Current repository authority:** This README is the single current entry point for TO WORLD engineering in this repository. When older project notes overlap with this file, this README controls current repository orientation and implementation rules. Original owner source, approved canon, and item-specific instructions retain their own scope and are not silently rewritten.

**Core data references:** [GAME_STANDARDS.md](GAME_STANDARDS.md) defines the shared portable item, inventory, spawning, transition, and persistence rules. [UNIVERSAL_GAME_SCHEMA.json](UNIVERSAL_GAME_SCHEMA.json) defines their machine-readable data shape; [UNIVERSAL_GAME_EXAMPLE.json](UNIVERSAL_GAME_EXAMPLE.json) is an example, not runtime proof. These files are incorporated by reference, not competing entry points.

**Historical context:** [PROJECT_COMPASS_AND_BUILD_PLAN_2026-11-26.md](PROJECT_COMPASS_AND_BUILD_PLAN_2026-11-26.md) is retained for historical project context and links. It is superseded by this README wherever the two overlap. It is not a second current authority.

**Vision:** an interconnected gaming system that connects with movies and film.

**TO WORLD is the shared world seed. READY MAKER ONE is the MMORPG / film project and recognizable entry point into that world.** They are related, not interchangeable names and not a folder hierarchy.

This repository is for building the connected game system. Existing working functionality is preserved. A feature is integrated only when it connects to the shared world contracts and passes the relevant tests; unverified status is not permission to discard or replace working code.

---


## Repository role within the TO WORLD collaboration

**This is the active public game design and code repository for collaborators.** GitHub is an intentional shared collaboration surface, not merely a public snapshot destination. Its job here is to hold versioned, source-traceable project records and the technical/design work needed to build the connected game system: code, schemas, standards, implementation notes, design specifications, build handoffs, tests, and verified project decisions. Public visibility is intentional so collaborators can inspect the game work and contribute. The privacy boundary is to keep personal/private information and private working material out of public repositories, not to hide the game.

### Keep the platform roles distinct

- **`to-world-open-crew` (this repository):** active public game design and code collaboration for TO WORLD. This README is the single current engineering entry point for this repository. Keep relevant design, technical records, source, schemas, tests, and status here in their existing locations. Do not treat the repository as a dump for every conversation, raw transcript, temporary handoff, or unrelated production file.
- **TO WORLD cosmology / story source:** [TO_WORLD_COSMOLOGY_FOUNDATION.md](canon/TO_WORLD_COSMOLOGY_FOUNDATION.md) records the founding cosmology and source-checked story relationships, including clearly labeled proposals and unresolved questions. It is a lore source, not a replacement for this README's engineering authority or the Google Drive controlling World Bible.
- **`chat.work.open.ai`:** the public-facing doorway and approved agent `.md` reference profiles, with cross-links to relevant live sources where appropriate. Its narrower website/profile role does not limit this separate game design/code repository.
- **Google Drive — TO WORLD:** Gemini-managed private and working source library for original artwork, photographs, video, audio, native creative-production material, production masters, source assets, and the controlling World Bible. Drive is not an automatic mirror of GitHub. ChatGPT does not operate Drive.
- **GitHub ↔ Drive handoff:** when Ryan explicitly requests a synchronization, ChatGPT reads the available source material and writes the relevant, source-checked project/canon update to the appropriate GitHub file; Gemini then reads that GitHub update and reconciles the corresponding existing Drive master. This is a deliberate, scoped handoff, not automatic bidirectional synchronization and not a rule that GitHub replaces Drive as the home for original media or production masters.
- **ChatGPT conversations / Library:** source-recovery and working-history material. They can supply original statements, corrections, and context, but are not a second project database. Durable project decisions belong in the appropriate project record with provenance.
- **Memory:** a lean operating instruction set, not a duplicate of GitHub project documentation.

### Publication and preservation boundaries

- Keep original artwork, photographs, video, audio, and other media binaries out of this public repository. Use source links and provenance records where they help collaborators locate approved originals. Do not put code in Google Drive.
- Do not publish private personal information, private inventories, credentials, private conversation dumps, or unapproved source material.
- Distinguish OWNER-STATED / OWNER-SUPPLIED / OWNER-APPROVED from ASSISTANT-PROPOSED, INFERENCE, UNVERIFIED, and SUPERSEDED material. A file's presence in GitHub proves that it exists, not that it is approved, implemented, tested, or current.
- Preserve working code, established project structure, frozen baselines, and original prompts. Make only the change Ryan specifically authorizes; no unrelated redesign, cleanup, renaming, migration, deletion, or replacement.
- Treat each repository's instructions as scoped to that repository. Do not carry an instruction from `chat.work.open.ai`, `to-dog-shared-room`, `to-dog-ops`, or another repository across to this one without checking its source and scope. Protected `ORDERS.md` / `AGENTS.md` files in their owning repositories retain their protection requirements; do not modify them as a side effect of work here.

### Authority note for resolving older GitHub descriptions

The 23 November rebuild plan was explicitly a working proposal, not an adopted order. Its “GitHub public snapshot only” description must not be generalized into the current role of this repository. A later owner-supplied 30 November execution instruction explicitly preserves the shared GitHub collaboration model and identifies `IsekaiSensei/to-world-open-crew` as the active public game design and code repository for collaborators. The 29 November website-and-agent-profile limitation applies to the separate public doorway/profile surface; it is not a blanket restriction on this repository. When dated records disagree, prefer the later, more specific owner instruction and retain the older record as history rather than silently rewriting it.


## 1. The owner-stated foundation

### One world, many ways to interact

Ryan's October 22 direction: TO DOG, TO OX, TO FAIRY and the other interfaces are different interactive ways to affect **the same seed**. Players can occupy different rooms, roles, devices, times, and representations while contributing to one shared game.

- One persistent world identity and state.
- Different interfaces and game representations act on that same world.
- A result created in one interface can become something another player encounters through another interface.
- A different camera, device, mode, or engine must not silently create another world.

**No separate world seed, inventory authority, save system, or disconnected game for each interface or minigame.**

### Modular construction is the language underneath the game

Ryan's November 2 correction:

> A cube shouldn't know it's part of a spaceship.

A component knows its geometry, connections, materials, properties, and current state. Its relationship with neighboring components determines what the larger assembly can do.

The construction grammar is:

**Geometry → Connection → Material → Function → Assembly → Transformation**

A castle, ship, robot, room, bridge, machine, tool, or habitat is an assembly of compatible components. Those are different results made from shared construction rules, not reasons to create a new game or a new primitive for every finished object.

The same components and identity must remain usable across gameplay, rendering, animation, and fabrication. Appearance can change without silently changing the underlying geometry or identity.

### The world outlives its renderer

World identity, geometry, relationships, rules, player consequences, and history belong to the shared world data, not to one engine's scene files.

Engines and devices provide ways to display and interact with that data. They must not maintain competing copies of the world.

### Minigames are interfaces, not isolated products

A minigame is a way to work with an idea, task, or representation. Its result can change shared objects, materials, terrain, geography, equipment, structures, routes, hazards, spells, spawn points, or other world state as the task requires.

- One minigame can serve different tasks.
- Different minigames can contribute to the same task.
- A minigame is not permanently restricted to one output category.
- Player Two may work in an idea-game representation without becoming a second in-world avatar.
- Results must carry into the shared world and be encountered by other players.

Tetris and Bejeweled retain their established applications. Those applications are not exclusive output limits.

### The first playable milestone is deliberately small

The owner-stated starting point is a **turn-based 4D game that produces a persistent 2D map**. The earlier issue reference is **[UNVERIFIED / LINK REMOVED]**.

- Players take turns in the 4D action/creation space.
- Their lines and actions contribute to the shared 2D map.
- A player's lines become part of the world another player lands in.
- A player's mistakes can persist as hazards that later players must handle.
- The 2D map is a playable consequence of previous actions, not a disposable score image.

**The fourth dimension is intentionally unspecified. Do not decide that it means time or any other axis without Ryan's direction.**

This turn-based milestone is a modular feature within the existing shared-world system, not a separate app, repository, runtime, or competing game. Build it within the connected system first. Do not begin with live multiplayer, a new telemetry system, or every long-term feature at once.

The earlier issue reference for the broader minigame clarification is **[UNVERIFIED / LINK REMOVED]**. The governing direction remains that minigames and devices contribute through shared-world interfaces; this does not enlarge the first milestone's scope.

---

## Prompt and scope integrity

This rule exists because the repeated failures came from assistant liberties taken after misunderstanding an individual instruction.

- The owner's original prompt is the instruction. Do not rewrite its meaning, target, scope, output, names, or constraints to fit an assistant's preferred interpretation.
- A request about one part, render, script, component, or scene is not permission to redesign the whole game or modify neighboring work.
- Make only the change the prompt asks for. Do not silently add features, remove constraints, rename things, change formats, or “improve” unrelated material.
- Preserve original prompt text. When a rewrite is explicitly requested, provide it as a separate version and leave the original intact.
- If a material ambiguity blocks the requested work, preserve the source and identify the one unresolved point. Do not fill it with an invented rule.
- An assistant explanation, summary, or proposed architecture never becomes owner direction merely because it was repeated or copied into another file.
- When an error is found, correct the specific error at its source. Do not use it as permission to reinterpret the rest of the project.

---

### Existing implementation baselines

- **Godot Aqua Workshop:** the existing Godot 4.7 Aqua Workshop / Forge Loft source contains the Tetris / Forge Foundry minigame. Its project handoff calls the minigame **TETRAFORGE**. The Godot runtime remains **UNVERIFIED**. See [Godot current build handoff](game/GODOT_CURRENT_BUILD_HANDOFF.md).
- **Roblox/Luau TETRAFORGE port:** a separate Roblox/Luau implementation, not the Godot Aqua Workshop baseline. Its runtime remains **UNVERIFIED**. The current `main` tree of this repository contains no Roblox/Luau project path, so no in-repository source location is claimed.
- **Inventory integration:** the Aqua Workshop's local WorldSeed inventory and the universal portable backpack remain **OPEN / UNRESOLVED**. Do not duplicate inventory, assume an adapter, or migrate saves without an explicit versioned bridge and preservation tests.

## 2. The shared technical model

The modular-node rule below governs implementation. For portable items, inventory, spawn points, spawners, transitions, and per-game saved runtime state, `UNIVERSAL_GAME_SCHEMA.json` and `GAME_STANDARDS.md` are the authoritative shared data contract. They describe specified data structures, not proof that every engine port has implemented them. Geometry, component connections, and richer world history remain separate implementation concerns until their exact fields are defined and validated.

### Locked Modular Node Architecture

1. **One shared world:** all interfaces and engines contribute to one connected underlying world and its shared identity/state.
2. **Modular nodes:** every new feature is a modular node that plugs into shared interfaces for geometry, identity, state, and data. Portable inventory, spawn, transition, and persistence data use `UNIVERSAL_GAME_SCHEMA.json` and `GAME_STANDARDS.md`.
3. **No competing authorities:** no node may create a competing game, inventory, save system, world seed, or project hierarchy.
4. **Preserve working functionality:** existing working behavior stays intact. No engine is locked; Godot, Unity, Roblox, and Blender remain open as tools/representations, subject to the same shared contracts and verification.

### One world record

There is one authoritative world identity and one coherent state/history model. Every interface reads and contributes changes to it through the same contracts.

The world record must be able to preserve, at minimum:

- Stable identity for the world, players, entities, components, and assemblies.
- Geometry, transforms, connection relationships, materials, properties, and current state.
- Player actions and the persistent results of those actions.
- World features created by play, including routes and hazards.
- Relevant item, resource, equipment, and construction state.
- History sufficient to reopen the world and retain the identity and consequences of prior work.

Do not duplicate or replace the portable inventory/save structures defined in `UNIVERSAL_GAME_SCHEMA.json`. That schema does not yet define a complete modular geometry/connection graph or the first milestone's 4D action/map contribution payload. Do not fabricate those missing fields or decide the fourth-axis meaning.

### One modular component model

A component is not a hard-coded finished object category. It is a reusable element with persistent identity and a defined construction relationship.

The model must keep these concerns distinct:

1. **Identity:** which component or assembly this is.
2. **Geometry:** its actual shape, dimensions, faces, edges, and vertices.
3. **Connections:** where and how it can connect to other elements, including the properties carried by a connection.
4. **Material:** what it is made from and its current material state.
5. **Properties and capability:** what it can do in its current context.
6. **State:** its current condition, transform, and relationships.
7. **Presentation:** how a device or renderer displays it.

A connection must be a real relationship in world data, not merely a decorative line. A visible joint is not proof of a valid mechanical, structural, power, or data connection.

Function emerges from the connected assembly and its state. Do not make a cube intrinsically a spaceship part, a door, or a wall.

### Blueprint identity is not backpack inventory

Scanning a structure should capture reusable construction information so it can be learned, rebuilt, modified, and saved without collecting every original part as a separate inventory entry.

Keep these separate:

- A reusable design / construction pattern.
- A particular built instance of that design.
- Portable player items and equipment.
- Workshop or shared material stock used by actual fabrication.

The owner also specified a universal item catalog and portable inventory for compatible games. Do not erase that system by confusing it with the rejected requirement to collect every component of a scanned design. Actual material use and manufacturing remain accountable; exact costs and recipes must come from approved design sources.

### One event and persistence path

World changes must be applied through the same shared state path regardless of which interface produced them. A turn-based action, a minigame result, a construction operation, or another approved interaction must not write to an isolated local save and pretend the shared world changed.

A successful save and reload must preserve the same IDs, geometry, connections, state, and consequences. Failed or incomplete operations must not leave half-applied world changes.

The detailed transaction and migration rules still require implementation and tests. Do not claim integration before those tests pass.

---

## 3. The four outward bridges

The owner described four ways the game connects to real-world outputs. They are bridges from the same underlying world data, not separate games:

1. **Gameplay → movement / motion data:** gameplay actions can provide motion-capture-usable information for real-world robotics and control.
2. **Buildings → buildable constructions:** structures in the world can become usable construction outputs.
3. **Parts → printable 3D files:** modular components can produce real printable part files.
4. **Characters → downloadable characters:** characters can be carried out as reusable downloadable assets.

These are design targets, not completed capabilities. Each bridge must preserve the identity, geometry, and relevant relationships of its source. An export must not silently substitute a newly invented object.

ATLAS is a separate post-read of the camera and movement material the game already generates and collects. Its stated input includes existing clips, markers, and matrix frames. Do not turn ATLAS into a new capture pipeline or claim the required data path exists until it is located and verified. The earlier issue reference is **[UNVERIFIED / LINK REMOVED]**.

---

## 4. Interfaces and responsibilities

These are different ways of working with the same world:

- **TO DOG:** performs building, assembly, repair, and related physical work.
- **TO OX:** provides the carrying / mobile-workshop interaction.
- **TO FAIRY:** connects player intention and selection to world interaction; the Fairy can also be a character and companion.
- **Minigames:** provide alternate task and idea interfaces.
- **Other devices and game representations:** provide different controls, viewpoints, and capabilities against the same world state.
- **Film / READY MAKER ONE:** presents the lived world and its history cinematically. Film production does not replace or rewrite the game events that supplied its source material.

An interface may have specialized controls and capabilities. Specialization does not grant it a private world, private inventory authority, or independent save.

---

## 5. Build sequence

This is the proposed implementation sequence, respecting the owner's small-first direction.

### A. Establish the shared-world foundation

Define the smallest world record and component/connection contract that can support the first playable milestone. Do not invent the open fourth-axis meaning or unprovided game rules.

### B. Make the turn-based 4D → 2D milestone work

Implement turn-taking, action capture, map creation, persistent player-contributed lines, and hazards from mistakes. Save, close, reopen, and verify that the resulting map and consequences remain.

### C. Prove one modular construction loop

Create and connect a small set of components using the same world identity and state path. Verify that changing their relationships changes the resulting assembly behavior without changing the components into hard-coded object categories.

### D. Connect minigames as world interfaces

A minigame must submit a task result through the shared world contract. Test that a result created in one representation appears correctly to another player in a different representation.

### E. Add the four outward bridges

Only after the same source data and identities survive the shared-world tests should export paths be connected to motion data, buildable structures, printable components, and downloadable characters.

### F. Evolve toward live connected play

The turn-based system is the initial proof. Live play, cross-device concurrency, broader multiplayer, and cinematic reconstruction grow from the same state model. They do not become parallel games.

---

## 6. Repository rules

The repository should remain direct. `README.md` is the single current repository entry point. The project compass is retained as historical context, not a competing current authority.

Target layout:

```
/README.md       One project entry point and this framework
/game/           One playable game runtime; minigames are modules within it
/world/          The shared world model, component definitions, and seed data
/adapters/       Input, display, engine, robotics, fabrication, and character exports
/tests/          Integration and persistence tests
```

No folder per minigame, no separate world seed per interface, no duplicate engine game, and no new design/recovery/status folder for every correction.

- No engine is locked. Godot, Unity, Roblox, and Blender may serve as tools or interfaces, but none may create a competing world, inventory, or save authority.
- The Godot Aqua Workshop baseline is the existing Tetris / Forge Foundry implementation named TETRAFORGE in its project handoff; its Godot runtime is **UNVERIFIED**.
- The Roblox/Luau TETRAFORGE port is a separate engine implementation, not the Godot Aqua Workshop project. Its runtime is also **UNVERIFIED**. No Roblox/Luau project path is present in this repository's current `main` tree, so this README does not claim the port is stored here.
- The Aqua Workshop local WorldSeed inventory and the universal backpack integration remain **OPEN / UNRESOLVED**. Do not create a second inventory ledger, infer an adapter, or silently migrate existing saves.
- Existing working functionality stays intact. Extend it through modular nodes and shared interfaces; do not replace it merely because integration work remains.
- Do not copy an isolated prototype into the active runtime and call it integrated.
- Keep original art, video, audio, and private production masters in their authorized storage. Do not put art binaries in Git.
- Keep source code and the technical data needed to build the game here.
- Do not recreate missing authority files or change protected orders without the required owner procedure.
- Do not add another explanation document when this README or an existing source file can be corrected.

---

## 7. Acceptance tests

No component or feature counts as connected until it passes the relevant tests:

1. **One world:** two different interfaces read the same world identity and observe the same committed change.
2. **One component identity:** a component retains its ID through connection, movement, save, reload, and supported export.
3. **Contextual function:** the same component can participate in different assemblies without becoming a different hard-coded primitive.
4. **Persistent consequences:** one player's map contribution or mistake is present for the next player.
5. **Shared minigame result:** a result produced by one minigame is visible as the correct world change through another interface.
6. **No partial mutation:** a rejected or failed operation leaves the prior valid world state intact.
7. **Outward bridge fidelity:** an exported part, character, structure, or movement record corresponds to its source identity and data.
8. **Engine independence:** changing the renderer or device does not create a new world or lose recorded history.

A passing unit test for an isolated prototype is not a passing integration test.

---

## 8. Current repository status

The existing tree contains separate Godot, Unity, and World Seed implementations and many design, recovery, handoff, and status directories. Their presence does not establish that they share one world, one component identity model, or one persistence path.

**Current status: the complete integrated game described here is not yet verified in code.** Existing engine projects and working functionality remain distinct implementation baselines. Their integration status must be tested against the shared contracts; unverified integration does not make existing functionality disposable.

The next code work is not a separate game, another inventory, another World Seed, or another architecture document. It is the smallest modular node within the shared-world system that proves the first milestone and uses the existing shared contracts.
