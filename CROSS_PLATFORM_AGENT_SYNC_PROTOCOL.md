# TO WORLD — CROSS-PLATFORM AGENT SYNC PROTOCOL
**Operational handoff contract · 22 December 2026**
**Purpose:** Allow ChatGPT, Gemini / Google AI, and other authorized agents to cooperate without creating competing project authorities or assuming that one platform can access another platform's private files.

## 1. Canonical storage split

| System | Canonical responsibility | Do not use it for |
|---|---|---|
| **Google Drive — TO WORLD** | Private/working source library, controlling World Bible, original media, native production documents, production masters, private asset records, and production-specific receipts | Git repositories, source-code authority, or automatic GitHub mirror |
| **GitHub — IsekaiSensei/to-world-open-crew** | Public-safe game design, code, schemas, technical records, additive implementation references, project map, and owner-cleared project changes | Original artwork, private media, private identity references, or a duplicate of every Drive source |
| **Google Photos** | Personal/family photo archive | TO WORLD production-media mirror |
| **ChatGPT conversations / Library** | Recovery of owner statements, source context, and conversation history | A second project database or substitute for the controlling source |
| **chat.work.open.ai** | Public-facing project doorway, approved agent references, execution route, and agent handoff instructions | Replacement for the main project repository or World Bible |

GitHub points to Drive for original artwork and controlling production sources where authorized. Drive may point back to GitHub for code, instructions, technical records, and the public project page. This is a **directional reference relationship**, not bidirectional file mirroring.

## 2. Authority and provenance

1. Owner statements, owner-supplied source materials, and explicitly owner-approved decisions control.
2. The controlling World Bible in Drive remains the canon authority. GitHub references and implementation records do not silently replace it.
3. Existing code, project-specific instructions, protected orders, and approved production records retain their own scopes.
4. An agent's summary, interpretation, proposal, generated code, or repeated text does not become owner-approved canon by repetition or silence.
5. Keep provenance visible: OWNER-STATED, OWNER-SUPPLIED, OWNER-APPROVED, ASSISTANT-PROPOSED, INFERENCE, UNVERIFIED, or SUPERSEDED.
6. Preserve original prompts and existing canon. Add cross-references or clearly marked appendices; do not silently rewrite, normalize, or replace source passages.
7. Never modify protected ORDERS.md or AGENTS.md without the required owner procedure and exact override phrase.

## 3. Agent responsibilities

### Gemini / Google AI — Drive primary steward
- Read the controlling World Bible and relevant native Drive sources.
- Preserve Drive source files and original media.
- Make only owner-authorized Drive edits.
- Keep GitHub references current when an authorized task requires a Drive-to-GitHub handoff.
- When asked to review a GitHub change, open the exact public GitHub URL, read the changed file and diff, and report discrepancies. Do not claim to have reviewed it without reading it.
- Return a plain-text completion receipt with exact document title, tab/section, changed locations, preservation check, and readback evidence.

### ChatGPT — GitHub implementation and cross-reference steward
- Read the current GitHub README and the exact project sources before editing.
- Make additive changes in the correct existing repository and path.
- Preserve code, project history, source attribution, and public/private boundaries.
- Do not claim to have read or modified Google Drive unless a Drive connector or user-supplied source actually made that possible.
- Provide Gemini with exact GitHub URLs, commit IDs, changed paths, and a plain-text QC request.
- Do not infer that a Git commit means a public site deployed or that runtime behavior passed.

### Other agents
- Follow the current project README and this protocol.
- Work only within explicitly authorized scopes.
- Report source, version, exact changes, tests, and unresolved items.
- Do not create parallel repositories, alternate World Bibles, duplicate indexes, or shadow mirrors.

These roles describe the intended workflow, not a claim that every agent currently has all required permissions or can access every connected service.

## 4. Access reality: diagnose before blaming

A public GitHub repository is readable by a browser-capable agent unless a platform, network, account, or tool limitation prevents it. A private Drive document requires an authorized Google account/session and sharing permission. A connector's read permission does not imply write permission.

As of this protocol's creation, the ChatGPT GitHub connection can read and write the public IsekaiSensei/to-world-open-crew repository and can read the connected private GitHub repositories. No Google Drive connector is exposed in the current ChatGPT tool session. This means ChatGPT cannot independently inspect or edit Drive from this session. It does not establish that Google is technically unable to read public GitHub, nor does it prove an intentional company policy to prevent AI cooperation.

When access fails, record:
- Platform and exact agent/model.
- Exact URL or repository/path.
- Public or private status.
- Account identity / connected account, without sharing secrets.
- Requested operation: read, write, publish, or deploy.
- Exact error text and timestamp.
- Whether the same URL works in an ordinary signed-in browser.
- Whether a different authorized agent can read it.

Do not infer a deliberate block from a connector gap, missing authentication, stale permission, unsupported file type, code-search indexing delay, or an agent's inability to use a tool.

## 5. GitHub-to-Drive / Drive-to-GitHub handshake

For each cross-platform change, use one small handoff packet:

**HANDOFF ID:** date + short task name  
**Source authority:** exact World Bible / Drive title and tab, or exact GitHub path and commit  
**Direction:** Drive → GitHub, GitHub → Drive, or review only  
**Requested operation:** read, compare, append, update link, or QC  
**Allowed scope:** exact file, section, or paths  
**Protected scope:** files/tabs/sections that must remain untouched  
**Provenance:** owner-stated / owner-supplied / owner-approved / proposal / inference / unverified  
**Expected output:** exact file or document and location  
**Readback requirement:** reopen the saved result and verify the change  
**Conflict rule:** stop and report; do not silently resolve competing sources

### Completion receipt

Every agent returns:
- Exact source read.
- Exact destination changed.
- Exact paths / tabs / sections.
- Commit SHA or document revision / link, where available.
- What was preserved.
- What was read back.
- What was actually tested.
- What remains unverified.
- Any conflicts requiring owner decision.

## 6. QC loop

1. **Authoring agent:** makes the scoped change and records its commit or document revision.
2. **Independent reviewer:** opens the exact changed source and compares it against the task and controlling authority.
3. **Reviewer reports:** factual errors, missing cross-references, accidental deletions, canon drift, privacy leaks, unsupported implementation claims, broken links, and status mismatches.
4. **Authoring agent:** fixes only confirmed issues in the authorized scope and records a new revision.
5. **Final readback:** both agents inspect the final result where permissions allow. If one cannot access the source, it reports NOT VERIFIED rather than guessing.
6. **Owner acceptance:** only the owner can approve a disputed canon change or expand scope.

## 7. Public webpage and deployment checks

- IsekaiSensei/to-world-open-crew is the canonical public-safe project and engineering repository.
- README.md is its current project entry point.
- index.html is the TO WORLD / GERTECH — Ready Maker One Public Hub.
- IsekaiSensei/chat.work.open.ai is the public-facing project doorway and agent-reference surface.
- A GitHub commit is not proof that a site deployment completed. Verify the actual deployment provider, build result, live URL, links, and mobile layout before saying PUBLISHED.
- Do not copy private Drive content into the public repository. Publish only public-safe summaries and links explicitly appropriate for the public audience.

## 8. Current cross-platform state on 22 December 2026

**Verified in this ChatGPT session:**
- IsekaiSensei/to-world-open-crew exists, is public, and is accessible through the connected GitHub tools.
- ChatGPT has read access and push permission to that repository.
- The repository README explicitly identifies Google Drive as the private/working source library and controlling World Bible, with Gemini / CO as primary steward.
- The README says the GitHub Wiki is selected as the reader-facing World Book destination, but its Home/sidebar publication is not yet readback-verified.
- The README points to the Google Drive folder TO WORLD — Core Canon & Registries (Clean) and states that the folder contains a reported 15-workbook clean registry collection; the workbooks themselves must be opened in Drive for exact contents.
- The private to-dog-shared-room repository is accessible through the connected GitHub account but is marked archive-only by the current public README.
- The current ChatGPT session exposes GitHub tools but no Google Drive connector.

**Not verified in this session:**
- Whether Gemini can currently open every public GitHub URL.
- Whether Gemini has current read/write permission to every relevant Drive folder or document.
- Whether the latest reported TO DREAM / QIMOTE and Six-Axis additions are present in the controlling World Bible exactly as described. The user reported the additions; this session did not read back the Drive document.
- Whether GitHub Pages, Netlify, or another provider has deployed the latest index.html.
- Whether any platform has deliberately blocked cross-company agent cooperation.

## 9. Current design sync target

See [TO DREAM, QIMOTE, Six-Axis Access, and Framework Breaker](design/TO_DREAM_QIMOTE_AND_SIX_AXIS_FRAMEWORK_2026-12-22.md). It is an additive design reference based on the conversation, not a replacement World Bible and not a claim of implementation.

## 10. Rule

**Share references, not uncontrolled copies. Share exact changes, not vague completion claims. Verify access, preserve authority, and let agents review each other's work without allowing either agent to silently rewrite the other's source.**
