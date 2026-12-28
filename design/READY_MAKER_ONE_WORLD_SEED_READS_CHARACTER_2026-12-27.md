# READY MAKER ONE — THE WORLD SEED READS THE CHARACTER
## Character-to-game generation from reality, actor, gameplay and intent

**Date:** 27 December 2026  
**Repository status:** Additive design draft; compiler not implemented  
**Purpose:** Define how a World Seed and a Character Sheet can be read together to generate a playable experience without inventing character facts or creating a disconnected world.

## 1. The central relationship

A World Seed and a Character Sheet are complementary inputs.

**WORLD SEED = REALITY.**  
**CHARACTER SHEET = ACTOR.**  
**GAMEPLAY LIBRARY = AVAILABLE INTERACTIONS.**  
**PLAYER INTENT = REQUESTED EXPERIENCE OR CHANGE.**

The intended relationship can be summarized as:

**WORLD SEED × CHARACTER SHEET × GAMEPLAY LIBRARY × PLAYER INTENT → PLAYABLE EXPERIENCE.**

This is a conceptual compiler model, not literal numerical multiplication.

The World Seed establishes the reality in which actions can occur. The Character Sheet establishes who is participating and what is known about that actor. The Gameplay Library supplies reusable interactions and abstractions. Player Intent indicates what the participant wants to do.

The game emerges from their relationship rather than being forced into a predetermined genre.

## 2. The World Seed

TO WORLD is the one shared world seed and creative foundation. A different game, engine, camera, device or player role does not by itself create a different world.

The World Seed preserves the identity, history, geometry, relationships, available systems and applicable rules of a world. It is more than a random map generator or an art prompt.

Existing World Seed material includes several distinct but connected concepts:

### Emergence and time

The recovered World Book describes creation and emergence through primordial conditions, time, thought, matter, energy and void. Fibonacci-associated emergence is a separate concept from encounter difficulty dice. The recovered partial ordering says Level 1 is only Fairies and Level 2 is the next least-complex race; later race identities and the full mapping remain OPEN.

Do not invent missing race assignments, convert emergence levels into ordinary character levels, or conflate Fibonacci emergence with difficulty dice.

### Geometry and construction

The geometry sequence is:

**VERTEX → LINE → FACE → MESH.**

The existing modular construction grammar is:

**GEOMETRY → CONNECTION → MATERIAL → FUNCTION → ASSEMBLY → TRANSFORMATION.**

A module does not have a hard-coded final purpose. Its function emerges from validated connections, compatible ports, materials, capabilities, state and world context.

The existing World Seed v0.1 prototype demonstrates a limited version of this principle. Its README states: “The cube does not know it is a spaceship.” A module is a context-independent component. A validated assembly can take on a role according to its topology and state.

### Image and source material as seed input

A photograph, screenshot, drawing, concept sheet, render or video frame can be used as source material for a new seed or a later interactive frame. The system must distinguish:

- OBSERVED: directly visible in the supplied source.
- INFERRED: a possible explanation or missing construction detail.
- CHOSEN: explicitly selected by the owner/player.
- CREATED: generated or constructed as a new result.
- VERIFIED: tested or checked against an appropriate source.

A picture does not automatically contain complete geometry, internal components, physics, materials, collision or manufacturing instructions. Unseen details remain OPEN until supplied, chosen or verified.

A generated world can become the source for a later seed while preserving its relationship to the parent and the events that produced it.

## 3. The Character Sheet

Every character should retain its original character record alongside an explicit D&D sheet.

These records have different jobs.

The original character record preserves identity, narrative continuity, source history, personality, relationships and project-specific facts.

The D&D sheet provides a structured tabletop rules vocabulary: edition, species, background, class, subclass, level, abilities, skills, saving throws, proficiencies, combat statistics and equipment where those values are actually known.

Do not replace the original character record with the D&D sheet. Do not force every field in the D&D sheet to be populated.

### OPEN means unknown

If a field has no source, it remains OPEN.

OPEN does not mean zero, average, default, or permission for the AI to invent a plausible value.

A character's documented abilities may be used even when numerical attributes remain OPEN. Unknown ability scores do not erase a separately established skill or history.

The compiler must preserve source attribution for every value and distinguish OWNER-STATED, OWNER-SUPPLIED, OWNER-APPROVED, ASSISTANT-PROPOSED, INFERENCE, UNVERIFIED and SUPERSEDED.

### Identity is not the same as presentation

Keep these separate:
- Character identity.
- Original character record.
- D&D rules sheet.
- Body / chassis / biological form.
- Skin / outfit / visual presentation.
- Equipment and loadout.
- Current role or control assignment.
- Skills and demonstrated capabilities.
- Experience and history.
- Relationships and Pair Bonds.

Changing a skin or renderer does not create a new character. A body feature does not automatically prove a functional capability. A character with wings needs a supported movement system before flight is treated as playable.

## 4. Character Lattice construction

The Character Lattice Master provides a visual and structural construction reference.

Its relevant concepts include a seed, geometry, frame/lattice, body modules, appendages, power modules, material modules, joints, poses, expressions, equipment and export.

The semantic Character Sheet describes who the character is and what they can do. The Character Lattice describes how a body or character representation can be assembled.

These are complementary sources, not interchangeable documents.

An image or outfit sheet can guide appearance, but the compiler must not infer unverified physics or behavior from the image alone.

## 5. Capabilities become gameplay verbs

A character record becomes playable when established capabilities can be translated into interactions.

The conversion is:

**CHARACTER FACT → CAPABILITY → PLAYER VERB → INPUT / TARGET → PRECONDITION → STATE CHANGE → FEEDBACK.**

The production cookbook format is:

**TOOL ID | PLAYER VERB | INPUT | TARGET | PRECONDITION | STATE CHANGE | PLAYER FEEDBACK | CODE REFERENCE | SOURCE STATUS**

For example, an established ability to pilot a spacecraft might support verbs such as PILOT, TURN, ACCELERATE, SCAN, NAVIGATE and DOCK. Each verb still needs actual controls, targets, constraints, state changes and feedback before it counts as implemented.

A character with documented repair knowledge might support INSPECT, DIAGNOSE, REPAIR and TEST. A character with an established relationship to another actor might support DIALOGUE, REQUEST, NEGOTIATE, COORDINATE or RESOLVE_CONFLICT, subject to the actual social and game rules.

The compiler must distinguish a capability that is established in the character record from an action that is merely proposed for a future game.

## 6. Gameplay Library

The Gameplay Library contains reusable abstractions drawn from prior games and tested mechanics.

Examples include:
- Prediction, timing and collision from Pong-like play.
- Spatial packing and constraint satisfaction from Tetris-like play.
- Navigation and pursuit from Pac-Man-like play.
- Modular construction and resource relationships from Minecraft-like play.
- Long-term dependencies from Civilization-like play.
- Exploration and contextual interaction from Skyrim-like play.
- Dialogue and consequential choices from KOTOR-like play.
- Relationships and reputation from Fable-like play.
- Inventory and encounter structures from Diablo-like play.
- Cooperation and role coordination from MMORPG raids.

These are references to underlying gameplay problems. They are not permission to reproduce another game's characters, writing, maps, artwork, music, code or other protected expression.

One abstraction can support many different characters and worlds. The same spatial-placement mechanic may construct a bridge, a vehicle module or a puzzle solution according to the world and player intent.

## 7. Compiler stages

The proposed character-to-game compiler operates through these stages:

1. READ WORLD SEED — identify world identity, revision, origin, environment, rules, geometry, resources and existing state.
2. READ CHARACTER — load the original character record and D&D sheet; preserve OPEN fields.
3. READ GAMEPLAY LIBRARY — identify reusable interactions supported by the target environment.
4. INTERPRET INTENT — determine what the player is asking to do, what target is involved and what outcome is sought.
5. EXTRACT CAPABILITIES — map established character capabilities into candidate actions and verbs.
6. FIND THE INTERSECTION — identify which actions are valid and meaningful in this world for this character.
7. COMPOSE A PLAYABLE SITUATION — select objectives, interactions, geometry, actors, conditions and feedback.
8. VALIDATE — check source, world rules, permissions, resources, physics/simulation rules, supported controls and unknowns.
9. COMPILE AND RENDER — map the validated experience to a supported runtime and presentation adapter.
10. RESOLVE, SAVE AND LEARN — the engine resolves action; persistent memory records the result; future experiences can encounter the updated world.

The AI interprets and proposes. The player authorizes consequential changes. The world engine resolves actual state. The save system preserves the result.

## 8. Genre is an output, not a cage

The same Character Sheet can enter different World Seeds and support different games.

A pilot might become a rescue pilot, explorer or courier depending on the world and the player's intent.

The same World Seed can support different characters and different viewpoints without becoming a different world.

A player might experience a space as a detailed 3D adventure, while another participant manages part of it through a builder/management interface. Their world state remains shared when the necessary bridge is implemented.

The Fallout Shelter / Fallout 76 model in owner-supplied material illustrates asymmetric perspectives: one person manages a settlement while another inhabits the same world through a first-person view. This is a design model, not a claim of an existing TO WORLD implementation.

## 9. Pair Bond inside the compiler

Pair Bond can influence which interactions become possible.

Two agents may have complementary strengths and limitations. The compiler can identify tasks that benefit from cooperation, but must not invent a skill or silently make the pair more capable than the evidence allows.

A successful joint action may be recorded as a candidate learned method. It becomes a reusable skill only after a defined test confirms the capability and its limits.

Pair Bond does not replace identity, Character Sheets, memory ownership or world-engine validation.

## 10. Example: the Meatball Sub test

The request “Can I have a meatball sub?” can become a character-to-game compiler test.

The World Seed provides the location, one-product-line economy, facilities, available resources, infrastructure and current state.

The Character Sheet describes the requester, including known mining, salvage or replicator capabilities while leaving unknown fields OPEN.

The Gameplay Library supplies request, scan, source, route, operate, assemble, inspect, receive and record interactions.

The compiler creates a playable transaction rather than merely generating a sandwich image.

The exact ingredient list and manufacturing requirements remain sourced from the controlling Page Two and manufacturing records. Proposed ingredient categories do not become a fixed recipe without owner approval.

## 11. Example: Zigatron

The existing World Book example for Zigatron provides a useful epistemic test.

His independent spacecraft piloting and pirate-fighting abilities are established. Numerical attributes, exact class, equipment and other unspecified details remain OPEN.

The compiler can therefore propose a piloting or exploration situation without inventing ability scores or filling his missing history.

This is the intended behavior: use what is known; preserve what is unknown.

## 12. Persistence and cross-engine boundaries

The world must outlive its renderer. Character identity and world identity should not be trapped inside one engine's scene files.

The existing universal game standards/schema cover portable item definitions, backpack entries, equipment references, spawner templates, world-local spawn points, transitions and saved game state. The separate World Seed v0.1 schema covers a limited construction domain: module instances, poses, materials, face states and explicit connections.

Do not duplicate those structures inside a new compiler schema. Reference the existing data domains and add a versioned adapter only when a real missing field is defined and approved.

The repository explicitly states that live cross-engine persistence, automated Character-Sheet-to-Game compilation, and some save integrations remain unbuilt or unverified. Do not claim otherwise.

## 13. Status and proof requirements

The character-to-game compiler is a design proposal, not an implemented software system.

A first proof should:
- Load one known World Seed and one known Character Sheet.
- Preserve all OPEN fields.
- Identify a small set of supported gameplay verbs.
- Compose one playable situation.
- Validate the proposed actions.
- Resolve an action through an actual engine.
- Save and reload the resulting state.
- Verify that another compatible view sees the same identity and consequence.

A written description, JSON proposal, static diagram or generated image is not proof of runtime behavior.

## 14. Design thesis

**The World Seed describes where you are. The Character Sheet describes who you are and what you can do. The Gameplay Library describes how you can interact. Player Intent determines what you want.**

The AI reads the relationship and proposes a game. The world engine makes it real within the supported rules. The persistent world remembers what actually happened.

---

## Source references

- README.md — shared world, modular construction, repository and source boundaries.
- world_seed_v0_1/README.md — existing construction data prototype and evidence limits.
- world_seed_v0_1/world_seed.schema.json — separate construction seed schema.
- UNIVERSAL_GAME_SCHEMA.json and GAME_STANDARDS.md — portable item, inventory, spawn, transition and persistence contracts.
- game/TO_FAIRY_WORLD_SEED_CURRENT_INSTRUCTIONS_2026-11-18.md — save/memory, stable IDs, World Seed and migration boundaries.
- PROJECT_OBJECTIVE.md — persistent player history and cinematic production.
- canon/TO_WORLD_COSMOLOGY_FOUNDATION.md — World Seed emergence and cosmological foundations.
- The World Book / Character Lattice Master references are owner-controlled Drive sources; this document does not replace them.

**Provenance:** Existing source rules are linked above. The compiler architecture, ten-stage lifecycle and example mappings are synthesis/proposal. Automated character-sheet-to-game generation remains unimplemented.
