# SHARED-WORLD INTERACTION LOOP
## One reusable engine; many worlds, maps, roles and representations

**Status:** DESIGN CONTRACT / DOCUMENTATION. This document makes the existing shared-world direction easier to apply. It does not claim a runtime implementation, create a second engine, change the universal save schema, or authorize changes to an active project baseline.

## Purpose

TO WORLD uses one persistent World Seed. TO DOG, TO ROACH, TO FAIRY, TO RAT, TO OX, READY MAKER ONE, and other experiences are distinct ways to encounter and act upon that shared world. They are not separate worlds that need separate copies of identity, inventory, history, or persistence.

The useful game-engine analogy is one engine running different maps and content packages. A map, story, genre, camera, character presentation, or control scheme can change without replacing the underlying world authority. The analogy describes modularity; it does not require every experience to become the same genre or play identically.

## The common interaction cycle

**PERCEIVE → CHOOSE → ACT → RESOLVE → RECORD → ENCOUNTER**

1. **Perceive** — Read the relevant world state: the actor, location, nearby entities, geometry, materials, relationships, available resources, active conditions, and known history. The interface presents only the information available to that actor or viewpoint.
2. **Choose** — Establish an intent, target, and available approach. The player may choose a direct action, a tool, a role, a construction process, a social interaction, or a specialized game/interface for the task.
3. **Act** — Submit an action through the capability appropriate to the current experience. Examples include moving, inspecting, collecting, using, repairing, constructing, transforming, trading, communicating, performing, or contesting. These are available action families, not a mandatory fixed sequence.
4. **Resolve** — Apply the relevant world rules and process requirements. Results depend on such things as geometry, connection, material, actor capability, equipment, resources, environment, timing, other actors, and consequences. An attempted action can succeed, fail, be interrupted, or produce an unintended result.
5. **Record** — Persist the resulting state changes and consequential event information under the shared world identity. Update the applicable actor, object, location, inventory, relationship, and world records through their existing authorities. Do not create a parallel inventory, save, world seed, or history ledger.
6. **Encounter** — Make the changed world available to other compatible views and experiences. Another player may arrive later, see the result, use the changed object, inherit a hazard, continue unfinished work, or encounter the history created by the earlier action.

The cycle repeats from the changed world. The persistent consequence, not a score screen or disposable minigame result, is what connects one interaction to the next.

## What is common, and what is swappable

### Shared engine responsibilities

- Maintain the identity and coherent state of the shared World Seed.
- Resolve actions against the applicable world and actor rules.
- Preserve object identity, relationships, and consequential changes.
- Use the existing shared data contracts for portable inventory, spawning, transitions, and saved game state.
- Expose recorded results to other compatible experiences without silently resetting or duplicating state.

### Experience / map package responsibilities

A package may supply its own:

- Map, terrain, room layout, scene composition, camera, and presentation.
- Actors, creatures, machines, objects, materials, and local points of interaction.
- Objectives, encounters, challenges, dialogue, recipes, and scenario conditions.
- Control mapping, interface, pacing, genre conventions, and permitted action set.
- Specialized resolution modules that use the shared world contracts.

A package configures and extends an experience. It does not become a competing world authority. A new map or story must not require a new copy of the shared inventory, save system, world identity, or event history.

## The Doom / WAD analogy

A WAD-like package is a useful mental model for a new map or experience: it supplies content and configuration to a known engine. The package can change the environment, actors, objectives, art, encounters, and permitted capabilities. It does not need to rebuild the engine or fork the persistent world.

The analogy has limits: TO WORLD experiences can include construction, simulation, social play, performance, exploration, and other forms that do not share DOOM's combat loop. Reuse the engine contract, not DOOM's genre assumptions.

## Actor, body, role, and loadout

Keep these concepts separate:

- **Identity:** the persistent actor or player identity.
- **Body / chassis:** the current physical or represented form and its capabilities.
- **Role / programming:** the current operating purpose, behavior profile, or control policy.
- **Loadout:** the tools, modules, equipment, and attachments currently available.
- **Experience:** the map, scenario, camera, and interface through which the actor participates.

A change of loadout, role, appearance, or experience does not by itself create a new identity. A body or module only supports actions compatible with its actual capabilities and current condition. Shared architecture does not mean every body can perform every task.

## Boundaries and existing contracts

- This loop is an organizing contract, not a replacement for UNIVERSAL_GAME_SCHEMA.json or GAME_STANDARDS.md.
- The universal schema remains the contract for its specified item, backpack, spawner, spawn-point, transition, and saved runtime data.
- Geometry, component connections, actor capabilities, richer world history, and specialized simulation rules must use their applicable project records; this document does not invent fields for them.
- The first playable milestone remains the owner-stated turn-based 4D action/creation space producing a persistent 2D map. The fourth dimension remains intentionally unspecified.
- Existing project-specific mechanics remain intact. For example, the TO DOG salvage/repair sequence is a local expression of the cycle, not a replacement for the universal cycle.
- A design record is not proof of code, runtime compatibility, tests, deployment, or owner acceptance. Report each status separately.

## Practical test for a proposed new game or map

Before creating a new engine, project branch, save system, or inventory, ask:

1. Can this be represented as a new map, scenario, actor, module, rule set, or interface using the existing shared world?
2. Which existing shared state does it read?
3. Which actions can it submit?
4. Which existing authority resolves and records the result?
5. How will another experience encounter the consequence?
6. What genuinely new capability cannot be expressed through the existing contracts, and what source or test demonstrates that gap?

If the experience can use the existing contracts, build it as a package or modular node. If a real gap remains, document the specific gap and propose the smallest additive extension. Do not duplicate the engine to avoid defining the interface.

---

**Relationship to existing records:** See the root README, GAME_STANDARDS.md, UNIVERSAL_GAME_SCHEMA.json, and PROJECT_OBJECTIVE.md.
