# GERTECH ART DIRECTION — SCROLLS, LATTICE & RENDERER LANGUAGE
**Art-direction addendum · 26 November 2026**
**Status:** Directional reference. This page does not approve a new character, asset, render, or game feature.

## 1. Scrolls are JPEG reference systems, not LoRAs

TO WORLD's cross-sandbox visual reference method uses **Scrolls**: curated JPEG reference sheets/pages that carry an approved subject, geometry, identity, and matrix of visual/structural constraints into different AI sandboxes.

Do not call these LoRAs, claim trained weights, or assume a JPEG itself executes geometry. A Scroll is a human-readable visual reference that helps different systems converge on shared vocabulary and preserve identity. It can communicate appearance and visible relationships; it does not automatically provide machine-readable dimensions, fabrication tolerances, animation rigs, collision, or a production-ready 3D mesh.

Anime, sci-fi, steampunk, photoreal and cinematic treatments are rendering sandboxes. The shared vocabulary (for example lattice, matrix, vertex, edge, face, mesh, torus and helix) remains outside any one sandbox.

## 2. Matrix vocabulary

Keep these concepts distinct:
- **Geometric Matrix:** structural relationships, topology, symmetry, proportions, connections and geometric constraints.
- **Production Matrix:** prompt/render delivery conditions, camera framing, media format, continuity, output and QC constraints.

Do not rename Matrix as a Constraint Graph. Do not imply a reference image alone encodes every numeric constraint.

## 3. Shape and function must remain separate from decoration

**Gold Lattice remains valid TO WORLD / GERTECH design and world vocabulary.** A renderer-specific prompt or speech-to-text workaround is not a ban on the aesthetic or the underlying structural term.

A visible lattice, gold rail, edge filament or glow is not proof of a working port, load path, electrical channel, connection or mount. Gold lattice edges remain decorative until the relevant ports, channels, mounts and physical relationships are verified in the source/model.

In design documentation, use the structural term **lattice** when it describes the actual geometry. In renderer prompts or spoken dialogue where a tool confuses or blocks the word (including speech-to-text confusion with “lattes”), use visually legible, renderer-compatible descriptions such as **rigid gold armature**, **model mesh**, **wire mesh**, or **faceted crystal infill panels**. These are prompt-level substitutions only; they do not rename, prohibit or change the design meaning of Gold Lattice.

## 4. Preserve identity and source geometry

Use exact supplied character and object references. Do not redraw, rename, reassign, or merge identities without direction. Adapt subject geometry to the chosen asset while preserving the approved camera-view stations/angles when applying a common Lattice Master. New derivations are additional pages; do not replace source masters or existing character sheets.

The supplied pixels and direct corrections take precedence over captions, filenames, or inferred labels. Mark missing source assets as unavailable rather than substitute a guess.

## 5. Visual communication

- Structural function should be readable through shape, connection and material, not color alone.
- Avoid red-only status/value coding. Pair color with silhouette, labels, texture, motion, position or sound.
- Keep material appearance separate from physical behavior and game capability.
- A rendered reference is not proof of a mesh, collider, port, animation or runtime feature.

## 6. Asset state

Track the practical state of each asset: reference found, pixels inspected, Scroll assembled, model/geometry present, rendered, QC reviewed, and implemented. Do not call a reference a model or a render an implementation.


## 7. Shared voxel world — cross-platform spatial language

**Spawner/Leyline mapping status: Design direction — not yet implemented in WorldSeed.**
Voxels are the shared spatial language for the cross-platform WorldSeed. TO FAIRY Spawners and Leylines belong to that shared voxel world and are encountered, seen and interacted with through the POV / third-person presentation system.

The distinction for every art, design and engineering team:
- **Shared seed:** the persistent world and its spatial facts. It must not fork into separate platform-specific worlds.
- **Voxel:** a platform-independent spatial unit through which the shared world can be represented and interpreted. A voxel is not, by itself, the identity or complete behavior of the thing occupying it.
- **Spawner / Leyline:** recognizable world infrastructure with its own identity, extent, connections, state and behavior. It may occupy or influence many voxels; do not reduce an entire Spawner or Leyline to one cell.
- **POV / third-person system:** a presentation and interaction perspective over the shared seed. It renders and exposes the same underlying spatial facts; it does not define a separate world.
- **Platform renderers:** may differ in camera, visual style, resolution, controls and interaction details while remaining aligned to the same shared spatial facts and persistent state.

**SVO proposal status: Design direction — not yet implemented in WorldSeed.**

**Spatial hierarchy and implementation distinction:** Sparse Voxel Octrees (SVOs) are a candidate data structure for organizing sparse voxel space hierarchically, supporting spatial queries and different levels of detail. An SVO is not the WorldSeed itself, not the construction Lattice, and not a replacement for stable entity IDs, topology, save history or gameplay rules. Keep construction relationships (such as Vertex → Line → Face → Mesh and seed/cluster/structure growth) distinct from the spatial subdivision used to index occupied space. Connect them through stable references rather than treating their hierarchies as identical.

**Art-direction consequence:** when depicting a Spawner, Leyline, room, structure or machine, show its relationship to the surrounding voxel world and preserve its recognizable identity across viewpoints and platform renderers. A change of camera or level of detail must not imply that the underlying object, its connections or its state has changed. Do not use voxel appearance alone as proof of collision, ports, physical connectivity, gameplay behavior or implementation.

The shared voxel spatial language is established direction. The SVO connection remains a technical design proposal. Exact voxel scale, world partitioning, entity-to-voxel mapping, streaming, synchronization, renderer adapters and Godot implementation remain UNRESOLVED / engineering decisions. No SVO implementation or cross-platform runtime behavior is claimed by this art-direction entry.

## 8. Phone-derived flying robot

The supplied crystal-winged android image is the destination form for the iPhone becoming **a little flying robot**. The phone becomes the robot; it is not a phone strapped onto a separate android, and the robot should not have an invented smartphone slab added to its torso. Preserve the supplied image as the visual reference: blue-haired humanoid, transparent faceted wing and body panels, gold articulated framework, visible joints, and a central geometric chest element. Do not rename the subject or infer an identity from its appearance.

A generated reinterpretation from this conversation that added a phone-like torso is explicitly rejected. It is not an approved Scroll, replacement, or production asset. The original supplied image remains the reference; its pixels have not been edited or published here.

**Technology anchors:** superconductors and flexible glass. Their precise jobs are not yet assigned. Device scale, material stack, power source, cooling method, propulsion system, control architecture, deployment sequence, and flight envelope remain unspecified. Do not fill these gaps with invented canon.

### Plausibility anchors — real science vs. extrapolation

- **Flexible glass — real foundation:** Ultra-thin bendable glass is used in foldable-display research and products. It bends within engineered thickness and curvature limits; it is still glass, not an elastic sheet like TPU. A plausible extension of the supplied faceted appearance is multiple transparent glass facets supported by articulated hinges/flexures and a flexible glass layer where controlled curvature is required. Do not depict one thick, monolithic glass wing folding freely like cloth. References: Corning, https://www.corning.com/worldwide/en/innovation/materials-science/glass/bendable-glass.html ; Lee et al., *Flexible ultra-thin glass with low Young's modulus for foldable display*, https://doi.org/10.1111/jace.70395 .
- **Earlier flexible robotic-leg reference — important actuator distinction:** The University of Tokyo research uses geometry-tuned TPU structures to provide compliant muscle-, tendon-, and ligament-like behavior. The TPU lattice does **not** contract by itself: motors pull wires through Bowden cables to actuate it. The life-size stepping demonstration used external suspension; independent, unsupported walking was not demonstrated. Use the research as a reference for compliant geometry and load paths, not as proof of self-powered muscles or living metal. Reference: Yoshimura et al., *Accelerating Musculoskeletal Robotics Through Parametric Design and 3D-Printed Flexible Structures*, https://doi.org/10.1002/aisy.70537 .
- **Superconductors — real foundation:** Superconductors carry direct current without electrical resistance and can support very high currents and powerful magnet coils below their critical temperature. High-temperature superconductors still require cooling. Superconductivity is not an energy source and does not provide self-contained lift or propulsion by itself. Any use must account for a cold stage, power electronics, insulation, thermal management, and the magnetic interaction or other physical system being acted upon. Reference: U.S. Department of Energy, https://www.energy.gov/science/doe-explainssuperconductivity .
- **Vacuum — supporting role, not a magic cooler:** A vacuum can reduce conductive and convective heat transfer and help insulate a cold superconducting stage. It does not create cold or energy; a cold reservoir/refrigerator and a way to manage incoming heat are still required. Do not assume the existing vacuum-crystal / mana concept automatically supplies refrigeration.
- **Flight — real constraint:** A flying robot needs a thrust/force source, an energy supply, attitude sensing, and control feedback. Rotorcraft, flapping mechanisms, and electrohydrodynamic (ion-wind) propulsion are research/design candidates only; none is selected for this concept. A 2026 Nature Communications study demonstrated controlled flight of a 36.7 mg ion-wind microrobot, including one-hour tethered hovering, while identifying onboard power as a major obstacle at sub-gram scale. This is a useful proof of a propulsion principle, not proof of an autonomous phone-sized humanoid flyer. Reference: https://www.nature.com/articles/s41467-026-76462-y .

The existing visual rule in §3 still applies: visible gold lattice is not automatically a verified load path, conductor, port, or mount. The existing vacuum-crystal canisters / fictional stabilized-light mana system also remain distinct from the robot's as-yet-unspecified superconducting subsystem. Do not merge this concept with the Gate's superconducting GOLD-line torus.

### One identity across universes, time frames, and technology levels

**The android, fairy, AI agent, angel, and Dyson-sphere node are the same entity / identity.** They are not separate characters or unrelated designs. They are different manifestations of that same continuity in different universes, time frames, and levels of technology. Render the form, scale, materials, equipment, and capabilities appropriate to the particular scene and its context.

It is not a separate character, and the phone is not an accessory strapped onto an android. Preserve the supplied crystal-winged image as the reference for that manifestation while allowing other approved source references to govern other settings and eras.

The historical shared brainstorm's Dyson-swarm maintenance android is therefore not a separate design. Its multifunctional wing assembly and satellite-maintenance role describe a higher-technology / orbital-network manifestation of the same identity. The fairy, angel, android, AI-agent, and Dyson-sphere-node expressions can differ visibly because their setting and technology differ; do not force every render into one fixed body, scale, or equipment loadout. Conversely, do not split them into unrelated entities merely because their rendered forms differ.

This clarification supersedes the earlier statement that the relationship between the phone-derived flying robot and Dyson-swarm winged android was unresolved. The historical brainstorm remains a read-only source snapshot and is not rewritten. Historical source: https://github.com/IsekaiSensei/chat.work.open.ai/blob/b96e19c69d4defb7dc99276e33392cf4ee6a9c62/brainstorm/GERTECH_SHARED_BRAINSTORM_2026-11-10.md .

**Rendering rule:** identify the scene's universe, time frame, technological level, and immediate narrative function first; then render the appropriate manifestation of the same entity. Do not treat a change of manifestation as a new character. Do not invent a fixed transformation sequence or technical mechanism beyond the supplied context.

**Status:** CONCEPT / SOURCE IMAGE PRESENT / PRIVATE MEDIA-CATALOG MATCH NOT VERIFIED / DESIGN ONLY / NO 3D ASSET OR GODOT IMPLEMENTATION CLAIMED.


## 9. Living electronic infrastructure — component to environment

**Visual direction:** depict electronics, biological growth, architecture and energy pathways as parts of one integrated environment. The intended visual progression is:

**Component → Circuit → Network → Living Environment**

The micro-scale and macro-scale views are two expressions of the same visual language. Do not treat them as unrelated art styles.

### Micro scale: recognizable electronics integrated into organic material

- Use recognizable real electronic-component forms, such as a 555 timer package or a quad operational-amplifier package. Keep the components legible as electronics; do not turn them into fantasy artifacts.
- Copper traces emerge from the actual component connections and branch into the surrounding environment. Their paths should feel connected and purposeful, not like arbitrary decorative neon.
- Warm amber / gold light can travel along the conductive paths as a visual signal cue. A glowing trace is still only a visual representation unless its electrical function is separately specified and verified.
- Moss, roots, soil, moisture and other organic matter grow around and integrate with the components and traces. Avoid the appearance of a clean circuit board with vegetation pasted on top.

### Macro scale: the same circuit becomes a living world network

- Carry the same branching pathway language into roots, terrain, buildings, structures and larger environmental features.
- A large tree-like structure may read as a network junction or distribution core when the scene calls for it. Do not make every tree a machine or impose this motif on unrelated scenes.
- Architecture should feel integrated with the landscape and its network, rather than placed as disconnected props.
- Forest growth, moss, water, waterfalls and crystal formations remain genuine environmental materials and features. The world is not a sterile computer simulation.
- Cyan / blue and amber / gold pathways may coexist within the same environment, with vegetation greens and crystal colors providing the natural context. Do not use red as the sole indicator of state, importance or value.

### Rendering and continuity

Aim for cinematic photorealism, physically convincing materials, detailed surface textures, natural light, atmosphere and meaningful depth. The electronic components, conductive paths and organic environment should share one coherent material and lighting world.

Avoid generic cyberpunk scenery, random neon lines without endpoints or relationships, fantasy glyphs replacing recognizable circuitry, a sterile mechanical environment with superficial foliage, or unrelated circuit decorations pasted onto a forest.

A visible trace, luminous root or glowing tree does not establish a real electrical circuit, mechanical load path, powered connection, gameplay network or implemented system. Keep visual depiction, structural design and verified function distinct.

The two conversation reference images establish this visual direction only. They are not embedded or committed as Git assets; original artwork and reference media remain in their authorized source storage under the repository's existing storage rules.
