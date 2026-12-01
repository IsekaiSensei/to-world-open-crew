# TO WORLD — ONE SHARED WORLD

**Vision:** an interconnected gaming system that connects with movies and film.

**TO WORLD is the shared world seed. READY MAKER ONE is the MMORPG / film project and recognizable entry point into that world.** They are related, not interchangeable names and not a folder hierarchy.

This repository is for building the connected game system. The current code is not accepted as an integrated implementation merely because it exists in this repository. The framework below is the target against which code must be rebuilt and tested.

---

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

The owner-stated starting point in [issue #22](https://github.com/IsekaiSensei/chat.work.open.ai/issues/22) is a **turn-based 4D game that produces a 2D map**.

- Players take turns in the 4D action/creation space.
- Their lines and actions contribute to the shared 2D map.
- A player's lines become part of the world another player lands in.
- A player's mistakes can persist as hazards that later players must handle.
- The 2D map is a playable consequence of previous actions, not a disposable score image.

**The fourth dimension is intentionally unspecified. Do not decide that it means time or any other axis without Ryan's direction.**

Build this turn-based version first. Do not begin with live multiplayer, a new telemetry system, or every long-term feature at once.

The larger clarification in [issue #23](https://github.com/IsekaiSensei/chat.work.open.ai/issues/23) defines how different minigames and devices eventually contribute to one shared world. It does not enlarge the first prototype's scope.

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

## 2. The shared technical model

The following is the proposed engineering structure for implementing the owner-stated design. It is not a claim that these systems already exist or have been approved as detailed schemas.

### One world record

There is one authoritative world identity and one coherent state/history model. Every interface reads and contributes changes to it through the same contracts.

The world record must be able to preserve, at minimum:

- Stable identity for the world, players, entities, components, and assemblies.
- Geometry, transforms, connection relationships, materials, properties, and current state.
- Player actions and the persistent results of those actions.
- World features created by play, including routes and hazards.
- Relevant item, resource, equipment, and construction state.
- History sufficient to reopen the world and retain the identity and consequences of prior work.

The exact field names and schema are not established here. Do not fabricate an inventory table, resource key, fourth-axis meaning, recipe, or conversion formula to fill a gap.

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

ATLAS is a separate post-read of the camera and movement material the game already generates and collects. Its stated input includes existing clips, markers, and matrix frames. Do not turn ATLAS into a new capture pipeline or claim the required data path exists until it is located and verified. See [issue #24](https://github.com/IsekaiSensei/chat.work.open.ai/issues/24).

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

The repository must become smaller and more direct, not gain another layer of paperwork.

Target layout:

```
/README.md       One project entry point and this framework
/game/           One playable game runtime; minigames are modules within it
/world/          The shared world model, component definitions, and seed data
/adapters/       Input, display, engine, robotics, fabrication, and character exports
/tests/          Integration and persistence tests
```

No folder per minigame, no separate world seed per interface, no duplicate engine game, and no new design/recovery/status folder for every correction.

- The first playable implementation should use the existing owner preference for Godot 2D/2.5D work. Unity is not a second independent game; any later Unity presentation must use the same world data and pass the same integration tests.
- Do not treat the current Godot, Unity, or World Seed prototype folders as connected or canonical simply because they are present.
- Existing code is disposable if it cannot satisfy this framework. Reuse is earned by passing integration tests, not by the age or quantity of files.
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

**Current status: the integrated game described here is not yet verified in code.** The current code is not a foundation that must be preserved. Treat it as unaccepted experimental material until it can demonstrate the acceptance tests above.

The next code work is not another standalone game, another inventory, another World Seed, or another architecture document. It is the smallest shared-world implementation that proves the first milestone and establishes the same modular-node foundation for everything that follows.
