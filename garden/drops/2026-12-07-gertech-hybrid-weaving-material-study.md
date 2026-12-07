# GERTECH MATERIAL STUDY PAGE — HYBRID WEAVING & THERMOPLASTIC JOINS

**Date:** 7 December 2026  
**Record type:** Page / Garden drop  
**Status:** EXPLORATORY RESEARCH — NOT CANON, NOT A VERIFIED PROCESS, NOT APPROVED FOR PRODUCTION  
**Source:** Ryan's current conversation request to investigate PLA, PETG, glass and acrylic yarn for introducing modern materials and joining methods into traditional weaving.

## 1. Owner-stated idea and boundary

Ryan's stated direction is to add modern material technology to traditional weaving. The materials named for investigation are PLA, PETG, glass yarn/fibre and acrylic yarn. Acetone fusing and torch techniques were mentioned as possible joining methods.

This Page records the brainstorm and the research findings. It does not establish a finished recipe, equipment specification, game mechanic, canon material rule, or safe production procedure. Do not promote it into the active build plan without a separate decision and material-specific testing.

## 2. Thermal reference: do not confuse softening, melting and processing

| Material | Useful thermal reference | What the number means |
|---|---:|---|
| **PLA** | Glass transition about **55–65 °C**; melting commonly about **149–170 °C** | Formulation, crystallinity and grade change the result. A printer nozzle setting is not the material's melting point. |
| **PETG** | Glass transition about **79 °C**; often **no distinct DSC melting peak** | PETG is generally treated as an amorphous copolyester. It softens above Tg and is melt-processed, but there is no single sharp melting point that applies to every grade. |
| **E-glass yarn / fibre** | Softening point about **840–850 °C**; fibre-forming viscosity range about **1,150–1,250 °C** | Glass does not have a single textile-style melt point in the way thermoplastic yarn does. The glass composition and the fibre sizing/binder must be considered separately. |
| **Acrylic textile yarn** | No dependable universal melt point. One textile reference lists softening/sticking around **204–254 °C** and yellowing above about **148 °C** | Commercial acrylic yarn is commonly polyacrylonitrile-based or a copolymer blend. Many acrylic fibres discolor and degrade rather than forming a clean melt. Check the actual yarn composition and maker's data. |

**Critical naming distinction:** acrylic textile yarn is not the same material as acrylic sheet/plastic (PMMA). Solvent behaviour for PMMA sheet cannot be assumed to apply to acrylic yarn.

Sources:
- [PLA thermal property study](https://www.mdpi.com/2075-1702/11/12/1086)
- [Polymaker PLA Pro technical data sheet](https://polymaker.com/wp-content/uploads/lana-downloads/TDS_Polymaker_PLA-Pro_v6.0_2026-01-30_EN.pdf)
- [University of Basel PETG material data](https://dbe.unibas.ch/en/services/core-facility-3d-print-lab/home/materials/petg/)
- [E-glass for Textiles safety data sheet](https://gltproducts.com/user/general_pdfs/30369/pdfb213.pdf)
- [Coats textile fibre properties](https://www.coats.com/en-us/info-hub/know-about-textile-fibres/?type=Threads)
- [Acrylic fibre overview](https://www.sciencedirect.com/topics/chemistry/acrylic-fiber)

## 3. Acetone: research result, not a universal fusing method

- **PLA:** PLA is generally insoluble in acetone under ordinary conditions, although lower-molecular-weight or lower-crystallinity formulations can behave differently. A 2025 study reports that heating changes PLA solubility in acetone sharply near 51 °C. That is not a safe invitation to heat acetone.
- **PETG:** published compatibility information is inconsistent. A study of particular printed specimens found high short-term resistance, while another compatibility reference rates PETG poorly against acetone. This makes acetone an unreliable, grade-dependent joining method, not a controlled PETG weld process.
- **Acrylic yarn:** do not infer that acetone solvent-welds PAN-based textile fibre. That claim is not established by the PMMA sheet literature.
- **PMMA acrylic sheet:** acetone can attack the surface and cause crazing. ACRYCLEAR's fabrication guidance specifically says acetone is not recommended for its acrylic sheet because of crazing.
- **Glass yarn:** acetone does not fuse the glass filaments. It may affect some organic sizing/finish systems; an E-glass textile SDS notes that sizing products can be soluble in many organic solvents.

**Acetone and open flame must never be combined.** NIOSH/OSHA list acetone's flash point at about **0 °F / −18 °C** and boiling point at about **133 °F / 56 °C**. Its vapour can form flammable mixtures at ordinary room conditions. Do not warm acetone to accelerate a bond, and do not use a torch while acetone is present or has not fully cleared from the work area.

Sources:
- [2025 PLA phase transition in acetone study](https://onlinelibrary.wiley.com/doi/10.1002/macp.202500197)
- [PLA solvent behaviour review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8747475/)
- [PETG/acetone compatibility reference](https://chemicalresistance.org/chemicals/acetone/petg/)
- [Nature study of solvent interactions with printed polymers](https://www.nature.com/articles/s41598-019-56350-w)
- [ACRYCLEAR acrylic fabrication guide](https://a.storyblok.com/f/146114/x/f5b42d52ac/acryclear_fabrication_guide_2024.pdf)
- [NIOSH Pocket Guide: Acetone](https://www.cdc.gov/NIOSH/NPG/npgd0004.html)
- [OSHA: Acetone chemical data](https://www.osha.gov/chemicaldata/476)

## 4. Torch and heat boundary

An open torch is not a repeatable joining tool for these mixed fibres.

- Acrylic/PAN fibres can discolor and thermally decompose rather than melt cleanly. Research on thermally decomposed PAN yarn identifies hydrogen cyanide and other nitriles among decomposition products. Do not torch acrylic yarn.
- E-glass itself remains intact to much higher temperatures than its organic sizing/finish. The cited E-glass textile SDS reports sizing decomposition beginning around 200 °C, long before the glass softening range. Burning off sizing is not the same as fusing glass.
- PLA and PETG can soften or melt under controlled heating, but direct flame gives poor temperature control and can degrade or ignite the polymer.
- Never bring a flame near acetone, acetone-wet material, solvent containers, or solvent vapour.

For any later physical trial, investigate controlled hot-air, heated-platen, or temperature-controlled extrusion/welding equipment only after checking the specific yarn and filament manufacturer data. Use appropriate local exhaust and follow the product SDS. No temperature setting is approved by this Page.

Additional source:
- [Thermal decomposition products of polyacrylonitrile yarn](https://doi.org/10.1002/app.1977.070210411)

## 5. Joining research remains open

This Page does not choose a weaving architecture or presume which materials are intended to join directly, which are intended to remain separate, or which pairings are worth pursuing. The list of PLA, PETG, glass yarn/fibre and acrylic yarn, together with acetone fusing and torch techniques, is the research scope Ryan supplied.

Investigate the named materials and joining techniques on their actual merits. Establish what each material can bond or fuse to, what conditions are required, what fails, and what alternatives exist for combinations where a proposed method does not work. Do not assume one joining method transfers to every material, and do not rule out a material pairing or direct join without evidence.

Keep the investigation tied to the intended weaving application as it becomes clearer: the textile structure, strand construction, required flexibility or rigidity, load, surface finish, and expected service conditions all affect whether a joining method is useful. Record the exact brands, grades, blends, sizing/finish, strand diameter, process conditions and test results. Preserve unsuccessful samples and observations as evidence rather than converting a failed trial into a universal rule.

**Safety boundary:** acetone and an open flame must remain completely separate. Torch and heat trials must account for the actual polymer/fibre decomposition behaviour and the sizing or finish on glass yarn. This Page approves no temperature setting or physical procedure.

## 6. Organization note — keep the meanings separate

Ryan's clarification on 7 December 2026: **Pages → Scrolls → Books → Bowls** is the collaboration and knowledge-organization method that helped the agents preserve, group, review and hand off work. It is not an in-world structure, game mechanic, architecture, or thing being built.

Do not confuse:
- an organizational **Scroll**, which groups related source Pages for review and handoff; and
- a GERTECH art-direction **Scroll**, defined in [GERTECH_SCROLLS_AND_ART_DIRECTION_2026-11-26.md](../../design/GERTECH_SCROLLS_AND_ART_DIRECTION_2026-11-26.md) as a curated JPEG visual-reference sheet/system.

The material-weaving idea remains one exploratory Page. It is not automatically a Scroll, Book, accepted production method, or canon entry.

## 7. Completion state

- Material names and broad thermal behaviours researched: **YES**.
- Universal melting point established for all four: **NO**.
- Acetone shown to be a dependable joining method across the four: **NO**.
- Torch method validated: **NO**.
- Physical coupon tested: **NO**.
- Project feature or canon approved: **NO**.
