# GERTECH ORBITAL NETWORK DESIGN
**Canonical design page · 26 November 2026**
**Status: DESIGN ONLY.** This is the active design reference for the orbital network.

## 1. Purpose and layer boundaries

TO WORLD uses distinct layers that can connect through defined interfaces without sharing or replacing one another's mechanisms:

| Layer | Governs | Does not govern |
|---|---|---|
| **Orbital** | Celestial mechanics, trajectories, transfer corridors, rendezvous, station-keeping, orbital resource movement | Pocket-dimension connections or workshop fabrication |
| **Gate** | GERTECH pocket-dimension connections and engineered Gate behavior | Celestial orbital transfers |
| **Workshop** | Making, processing, assembly, repair, fabrication and material accounting | Orbital trajectory rules or Gate connection physics |
| **WorldSeed** | Persistent spatial structure, entities, stable IDs, topology and saved world state | The physical transport law used by another layer |

**Layer governance rule:** each layer owns its own mechanism. Connections between layers are explicit interfaces and do not make the mechanisms interchangeable.

### Two distinct transportation systems

**A. Orbital transportation — physical celestial mechanics.** This includes Lagrange regions, halo/Lissajous orbits, invariant manifolds, rendezvous, relative motion and trajectory corrections. An orbital transfer is not a Gate jump.

**B. Gate transportation — GERTECH pocket connection.** This uses the established Gate vocabulary and mechanism: superconducting GOLD-line torus support, aligned entangled double-helix connection, and stable aperture only when the required conditions cohere. Misalignment produces chaotic non-connection. A Gate jump is not a low-energy orbital transfer.



## 2. Orbital mechanics reference

- In the circular restricted three-body model, L1, L2 and L3 are collinear equilibrium points and are dynamically unstable.
- L4 and L5 are triangular equilibrium points, 60 degrees ahead of and behind the secondary body's orbital position. Their linear stability is conditional on the system mass ratio; the familiar Routh threshold is approximately 0.0385 for the smaller body's normalized mass parameter.
- Spacecraft do not simply park at unstable points. They may fly halo or Lissajous orbits around them and require mission-specific station-keeping.
- Trojan asteroids orbit the Sun in a planet-sharing orbit near L4 or L5. They do not orbit the planet. Their libration paths may be tadpole or horseshoe-shaped.
- Stable and unstable invariant manifolds associated with suitable periodic orbits form transport structures in phase space. They can provide low-energy pathways between orbital regions, but are not free transport and do not remove insertion, targeting or correction requirements.
- A manifold transfer requires an actual trajectory design.

This page is a design reference. Mission-specific numerical claims, trajectory solutions and operational costs require source-specific research and validation before use.

## 3. Near-Dyson / Orbital Network concept

**Near-Dyson** means a sparse, layered energy-distribution network, not a solid Dyson sphere and not a dense shell of collectors. It is a design concept only.

Possible conceptual layers:
1. **Primary collectors:** inner heliocentric solar-collection assets.
2. **Beam relays / power nodes:** selected heliocentric and planetary-region relay positions, chosen by line of sight, orbital dynamics and mission need.
3. **Local terminals and storage:** receivers near Earth, Mars, asteroid-industry locations and habitats.
4. **Beam management:** microwave or laser transmission, acquisition, pointing, tracking, reception and relay/re-amplification where separately justified.
5. **Maintenance and resilience:** dust and micrometeoroid response, thermal-cycle repair, alignment calibration, electronics swaps, radiator/tank repair, and redundant routes.

Energy transport and mass transport remain separate jobs:
- The Near-Dyson network moves energy and control/communications signals where specified.
- Directed orbital aggregation moves physical mass.
- They may support each other, but one is not the mechanism of the other.

## 4. Directed orbital aggregation concept

survey small bodies, model long-horizon orbital flows, and use carefully timed small delta-v inputs, sails or other specified perturbation techniques to guide relative motion and reduce encounter velocities. Candidate outcomes include controlled rendezvous, shepherding, capture and eventual aggregation where the physical conditions permit.

Keep feasibility explicitly unresolved. Chaos can amplify errors; it is not automatically a capture aid. Horseshoe motion does not become a tadpole orbit merely because a generic push is applied. Each maneuver requires an explicit target orbit, perturbation and stability analysis. Gravitational reaccumulation, rubble-pile behavior, contact dynamics and active shepherding are separate design questions.

## 5. Operating scales

A single simulation can be navigated through three operating scales. These are an organizational and game-design frame, not three separate games or evidence of implementation.

| Scale | Player viewpoint | Candidate activities |
|---|---|---|
| **MICRO** | Maker at the bench | assemble, repair, inspect joints, replace components, process materials |
| **MESO** | Pilot in orbital corridors | insertion, rendezvous, halo-orbit station-keeping, intercepts, manifold navigation |
| **MACRO** | Captain at the system map | allocate resources, route fleets, manage collector/relay/terminal network and system resilience |

The camera scale changes; the underlying world and its authoritative state do not fork.

## 6. Arcade-to-simulation production references

These are design mappings for player interaction and teaching loops, not implemented minigames or current task assignments.

| Reference | Candidate simulation expression |
|---|---|
| Tempest / Tron / Rez | geometry and flow control, beam alignment, relay lock, halo-orbit station-keeping |
| Centipede / Breakout | clear/build under pressure, lattice assembly, micrometeoroid repair, salvage and rubble processing |
| Light-cycle / interception | relative-velocity matching, interception and drifter capture |
| Minesweeper / Bubble Bobble | deduction, fault detection, containment and cascade prevention |
| EVE Online | macro logistics, resource allocation and fleet routing |
| Space Engineers | modular lattice construction and structural integrity |
| Kerbal Space Program | orbital relative motion, rendezvous and low-delta-v intercepts |

The same player can zoom from maker to pilot to captain. The arcade reference supplies an interaction grammar; it does not replace the underlying simulation.

## 7. Status and implementation boundary

| Topic | Status |
|---|---|
| Orbital and Gate transport distinction | DESIGN ARCHITECTURE / GOVERNANCE RULE |
| Near-Dyson energy-distribution network | DESIGN ONLY |
| Halo/Lissajous and invariant-manifold navigation | DESIGN ONLY |
| Directed orbital aggregation | DESIGN ONLY / feasibility unresolved |
| MICRO / MESO / MACRO frame | DESIGN ONLY |
| Arcade-to-simulation mappings | DESIGN ONLY |
| Gate torus / entangled double-helix mechanism | Existing GERTECH design vocabulary; not current-game implementation |
| Current Aqua Workshop orbital layer | Not implemented / not claimed |
| WorldSeed inventory ↔ universal shared backpack | UNRESOLVED; integration not verified |

## 8. Required source and status discipline

Every addition must identify its source and state. Use:
- **DESIGN ONLY** for concepts, architectures and visual/system proposals not implemented.
- **ACTIVE BUILD** only for source-backed current work, with runtime evidence stated separately.
- **HISTORICAL PROTOTYPE** for prior builds that are not the current baseline.
- **UNRESOLVED** for missing mappings, implementation facts, parameters or approvals.



## 9. Current game baseline reference

The current source-level game record remains **GERTECH Aqua Workshop + Forge Loft**, with one playable 10×20 Tetris / Forge Foundry (TETRAFORGE). The other six arcade docks are scenery only. The WorldSeed 1.0 graph, local inventory and save/reset pathways are present in the source record; Godot runtime remains unverified in the handoff environment. The Aqua Workshop is legacy source/save schema relative to the separate TO FAIRY World Seed direction and must not be overwritten by it.

See [current Godot handoff](../game/GODOT_CURRENT_BUILD_HANDOFF.md), [TO FAIRY World Seed instructions](../game/TO_FAIRY_WORLD_SEED_CURRENT_INSTRUCTIONS_2026-11-18.md), and [game progression/build audit](../game/GERTECH_MAN_IN_THE_POCKET_PROGRESSION_AND_BUILD_AUDIT_2026-11-11.md).

## 10. Document control

This is the sole active title for the orbital/network design lane: `design/GERTECH_ORBITAL_NETWORK_DESIGN.md`. Earlier conversational labels and temporary filenames are aliases or historical references, not competing masters. Update this page additively; preserve dated source records and never imply the design became active build without a verified implementation and explicit owner direction.


## 11. Vessel / colony-ship architecture interface

The orbital and Near-Dyson network design can support the vessel concepts indexed in [Astrofarmers Union & Vessel Interconnection](ASTROFARMERS_UNION_AND_VESSEL_INTERCONNECTION_INDEX_2026-11-27.md).

The connected design vocabulary currently distinguishes:
- **Dragon:** capital-ship / host architecture, described as able to house other vessels or systems. Its exact relationship to the Leviathan remains open.
- **Behemoth Leviathan:** world-colony ship and one of the player's starting assets.
- **Fairy Ship:** shuttle in relation to the Leviathan, while giant relative to its own occupants and described as having a colony-ship scale or identity.
- **Starting group:** Behemoth Leviathan, Fairy Ship, and crew; the opening objective involves extracting Gertrude from the Fairy Ship.

The orbital layer can govern actual trajectories, rendezvous, transfer corridors, and station-keeping for these vessels. The Gate layer may provide a separately designed pocket connection. Workshop processes may fabricate and maintain components. WorldSeed may represent persistent vessels, rooms, crew, and docking state if a future schema is specified. **These are interfaces between layers, not interchangeable mechanisms.**

The owner's “Voltroning” direction means components can connect into configurations selected for a particular game's needs while retaining their own identities and independent usefulness. Do not assume every vessel must merge into the Dragon, that the Dragon and Leviathan are the same ship, or that a capital-ship configuration is the only valid arrangement.

The November 11 [solar Dragon handoff](../game/handoffs/TO_DOG_SOLAR_DRAGON_SHARED_MAP_2026-11-11.md) is related design history, but does not establish that its Dragon power-station imagery is the same entity or configuration as this capital-ship host concept.


## 12. Solar Power Satellite (SPS / SBSP) design family

**Status: DESIGN ONLY.** Solar Power Satellites are an orbital energy-generation and transmission architecture. They provide an intermediate system scale between local planetary power infrastructure and the sparse Near-Dyson network. They do not replace the Orbital / Gate / Workshop / WorldSeed boundaries above.

### 12.1 Core system architecture

A practical SPS has three connected segments:

1. **Orbital collector:** photovoltaic arrays or concentrating reflectors collect sunlight and convert it to electricity, directly or through a thermal conversion stage.
2. **Power conditioning and wireless transmission:** power electronics condition the collected electricity and drive a directed microwave phased array or laser transmitter.
3. **Ground or space receiver:** a microwave beam is received by a rectenna and converted to electricity; a laser beam is received by photovoltaic or another compatible energy-conversion surface. A space receiver can feed a local station, vehicle, habitat, or another relay.

Geostationary orbit (GEO) is a common choice for continuous Earth delivery because the satellite can maintain a nearly fixed position relative to its ground receiver. GEO is not the only possible orbit: mission geometry, eclipse periods, orbital coverage, receiver location, system mass, and transmission architecture determine the appropriate orbit.

### 12.2 Major design families

1. **Classic large rigid / semi-rigid platforms (1970s–1990s reference concepts).** Large planar arrays or concentrator structures feed a central microwave transmitter. These concepts establish the scale of the mass, launch, construction, and receiver problem. The 1979 NASA/DOE reference work included a 5 GW-class system; it was a conceptual reference study, not a built power station.

2. **Modular / sandwich concepts.** Thin, repeatable modules combine photovoltaic collection on one face, microwave antenna elements on another, and power-conversion electronics within the module. The intended advantages are mass production, standardized interfaces, deployability, and robotic assembly. Caltech's lightweight MAPLE array demonstrated an important wireless-transfer technology, but not a grid-scale SPS.

3. **Concentrator designs.** Lightweight mirrors or lenses focus sunlight onto smaller, high-efficiency photovoltaic or thermal receivers. This can reduce the area of expensive conversion cells while increasing requirements for optical alignment, thermal control, reflector stability, and pointing. SPS-ALPHA and CASSIOPeiA are useful reference families; CASSIOPeiA also uses a helical module arrangement.

4. **Helical / multi-rotary / distributed architectures.**
   - **CASSIOPeiA:** a UK Space Solar concept using reflective surfaces and a helical arrangement of photovoltaic, power-electronics, and microwave-transmission elements. Its coordinated antenna architecture is intended to steer the beam as the structure's orientation changes. UK feasibility work has involved the Satellite Applications Catapult and Thales Alenia Space. Keep this UK concept distinct from ESA's wider SOLARIS research activity; do not describe CASSIOPeiA as an ESA-built or flight-proven system.
   - **MR-SPS (Multi-Rotary-Joint SPS):** a Chinese modular concept described in a 2023 design paper. It distributes solar-cell sub-arrays and corresponding microwave antenna sub-arrays, connected through conductive rotary joints. Each paired module can operate independently and multiple modules can be assembled into a larger system. This is a published concept, not a demonstrated operating satellite.
   - **Distributed constellations:** multiple smaller spacecraft can cooperatively collect, relay, or transmit power. The formation, timing, phase coordination, beam control, collision avoidance, and inter-satellite links become part of the system design.

5. **Laser-based variants.** Near-infrared laser transmission can use smaller apertures and highly directional beams. It is more sensitive to clouds, atmospheric turbulence, pointing error, and receiver safety constraints. Laser links may be more attractive for space-to-space delivery or for a high-altitude receiver that performs a separate onward transfer to the ground.

### 12.3 Wireless transmission options

| Method | Reference band / wavelength | Advantages | Main constraints |
|---|---|---|---|
| Microwave | 2.45 GHz or 5.8 GHz | Low atmospheric attenuation; rectenna conversion is a well-studied receiver approach | Large transmitting and receiving apertures; phased-array control, sidelobes, spectrum coordination, and beam-safety requirements |
| Laser | Near-infrared, approximately 1 μm | Compact apertures and high directionality | Weather and atmospheric turbulence for ground links; precise pointing, thermal management, and stringent optical safety |

The 2.45 GHz and 5.8 GHz bands are design candidates, not a universal selection rule. For a comparable beam geometry, the shorter wavelength at 5.8 GHz can reduce aperture size, while propagation, weather sensitivity, hardware efficiency, spectrum rules, and rectenna design must be evaluated together. Do not state that one band is preferred by all grid-scale concepts without a specific system trade study.

### 12.4 Key engineering challenges

- **Mass and specific power:** delivered watts per kilogram, including the collector, support structure, wiring, power electronics, transmitter, thermal hardware, deployment systems, and station-keeping propellant.
- **In-orbit assembly and deployment:** kilometer-scale structures require repeatable modules, reliable joints, autonomous or crew-supported assembly, inspection, and repair.
- **Thermal management:** conversion electronics, transmitters, and other high-power components reject waste heat in vacuum; radiators and thermal paths are structural design elements.
- **Beam control and safety:** acquisition, pointing, tracking, phased-array synchronization, sidelobe control, receiver alignment, exclusion zones, and automatic shutdown or safe beam-spread behavior when the pilot/target signal is lost.
- **End-to-end efficiency:** collection, conversion, transmission, reception, and grid conditioning must be assessed as one chain. High efficiency in one component does not establish high system efficiency.
- **Debris and long-life maintenance:** large structures and distributed constellations need micrometeoroid/debris protection, collision avoidance, replaceable modules, and safe end-of-life plans.

### 12.5 Status and evidence available in late 2026

Keep research demonstrations, published designs, commercial announcements, and delivered power separate.

- **Origin and historical reference:** Peter Glaser's foundational paper, *Power from the Sun: Its Future*, was published in *Science* on 22 November 1968. NASA/DOE reference studies followed; the 1979 reference system is a 5 GW-class concept, not a constructed installation.
- **Caltech SSPD-1 / MAPLE:** Caltech reported in June 2023 that MAPLE demonstrated wireless power transfer in space and detected a transmitted signal at a ground receiver. This was a technology demonstration, not utility-scale delivery.
- **JAXA / OrigamiSat-2:** launched on 23 April 2026, this satellite carried deployable-membrane perovskite solar cells. JAXA reported on 30 October 2026 that power from those cells had been supplied to the satellite bus during on-orbit operation. This validates a lightweight solar-cell technology; it was **not** a demonstration of wireless power beaming to Earth.
- **JAXA SSPS research:** JAXA continues work on microwave and laser wireless transmission, large-scale space-structure construction, space solar cells, and debris mitigation. This is an R&D programme, not an operating SPS.
- **CASSIOPeiA / UK work:** Space Solar published an engineering-design update for its CASSIOPeiA concept in 2024. UK Government SBSP competition records document feasibility and design work involving the Satellite Applications Catapult, Thales Alenia Space, and Space Solar. These are design and test programmes, not a completed orbital power station.
- **MR-SPS:** the 2023 Chinese multi-rotary-joint paper is a modular architecture proposal. It should not be counted as a flight demonstration.
- **Commercial announcements:** Reuters reported in April 2026 that Meta had an agreement for early access to up to 1 GW from Overview Energy, with an initial orbital demonstration expected in 2028 and commercial delivery targeted for 2030. Virtus Solis and Brae Systems announced a 20-year PPA in September 2026 for an **initial 100 MW**, with an option to expand to **250 MW** within three years of initial commercial operations; the companies announced a public wireless power-transfer demonstration for March 2027. These are announced contractual terms and future milestones, not delivered orbital capacity or a completed demonstration.
- **Scale status:** no full-scale GW-class SPS is operating as of 29 November 2026. NASA's 2024 assessment treats operational SBSP as a future-system question and describes substantial present-day technical and cost barriers. Commercial target dates must remain targets until demonstrated.

### 12.6 Relationship to TO WORLD / GERTECH progression

SPS-class infrastructure is a practical intermediate scale between planetary energy systems and a denser stellar-collector swarm. It provides a modular test of collection, conversion, wireless transmission, reception, orbital assembly, and long-duration maintenance before scaling the same industrial grammar outward.

The existing project loop can supply the manufacturing logic:

**identify material → sort and process → fabricate standardized modules → assemble and connect → test power and beam path → deploy → inspect, repair, and expand.**

Candidate standardized modules include collector tiles or membranes, reflector/concentrator panels, structural lattice and trusses, rotary or fixed joints, power-conditioning electronics, radiators, microwave antenna tiles or laser transmitters, pointing/control units, and receiver/rectenna modules. Module identity, physical connection, orientation, power state, and maintenance history belong to the persistent world record when a future implementation supports them.

The layer responsibilities remain distinct:

- **Workshop** fabricates, assembles, repairs, and accounts for physical modules.
- **Orbital** governs deployment trajectories, rendezvous, station-keeping, line of sight, and orbital servicing.
- **WorldSeed** retains the persistent identity, structure, connections, and operating state of the installation.
- **Gate** remains its separate pocket-connection mechanism; it is not a substitute for an orbital power-beaming link.

A modular SPS node is a suitable progression target before a dense Dyson-style collector network. The same standardized modules and industrial processes can later support both, but the near-term game task is not to assume either system already exists. This remains **DESIGN ONLY** and does not change the current Aqua Workshop baseline or claim an implemented SPS simulation.

### 12.7 Reference sources

- Peter E. Glaser, [“Power from the Sun: Its Future,” *Science* (22 November 1968)](https://pubmed.ncbi.nlm.nih.gov/17769070/).
- NASA NTRS, [Satellite Power System Reference System report (1979)](https://ntrs.nasa.gov/citations/19790013367) and [Design Considerations for Solar Power Satellites](https://ntrs.nasa.gov/citations/19790032725).
- NASA, [Space-Based Solar Power assessment (11 January 2024)](https://www.nasa.gov/wp-content/uploads/2024/01/otps-sbsp-report-final-tagged-approved-1-8-24-tagged-v2.pdf).
- Space Solar, [CASSIOPeiA concept engineering update (7 February 2024)](https://www.spacesolar.co.uk/space-solar-takes-major-step-forward-with-its-cassiopeia-concept/).
- UK Government, [Space-Based Solar Power Innovation Competition awards and feasibility studies](https://www.gov.uk/government/publications/space-based-solar-power-innovation-competition-successful-projects/space-based-solar-power-innovation-competition-details-of-organisations-awarded-funding).
- Hou et al., [“Concept design on modular multi-rotary joints solar power satellite” (2023)](https://ycyk.spacejournal.cn/en/article/id/202303001).
- Caltech, [SSPD-1 / MAPLE wireless power-transfer demonstration (1 June 2023)](https://www.caltech.edu/about/news/in-a-first-caltechs-space-solar-power-demonstrator-wirelessly-transmits-power-in-space).
- JAXA, [R&D on Space Solar Power Systems](https://www.ard.jaxa.jp/eng/research/ssps/ssps.html) and [OrigamiSat-2 perovskite solar-cell on-orbit demonstration (30 October 2026)](https://www.ihub-tansa.jaxa.jp/english/topics_Origamisat2_en.html).
- Reuters, [Meta / Overview Energy agreement (27 April 2026)](https://www.reuters.com/legal/litigation/meta-partners-with-space-startup-overview-energy-secure-solar-power-data-centers-2026-04-27/).
- Virtus Solis, [20-year Brae Systems PPA: initial 100 MW with an option to expand to 250 MW (30 September 2026)](https://www.virtussolis.space/blog/virtus-solis-signs-landmark-20-year-ppa-with-brae-systems) and [company press release](https://www.prnewswire.com/news-releases/virtus-solis-signs-landmark-20-year-space-solar-ppa-with-brae-systems-to-deliver-250-mw-of-orbital-baseload-clean-power-302894283.html).
