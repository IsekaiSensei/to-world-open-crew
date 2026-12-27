# TO WORLD — GITHUB COLLABORATION PROTOCOL

**Owner-directed operating rule · 27 December 2026**  
**Status:** Active GitHub workflow policy. This replaces the multi-agent GitHub coordination roles in the 22 December protocol. It does not replace the controlling World Bible or project-specific instructions.

## 1. Purpose

Keep the public TO WORLD repository usable without conflicting agent notes, duplicate records, competing edits, or unreliable repository snapshots.

**Only ChatGPT and Grok are designated AI agents for work in this GitHub repository.** This is the owner's workflow authorization. Because this repository is public, it does not technically prevent other people or services from viewing public files. It means no other AI agent is to be brought into the repository workflow, supplied repository snapshots, or assigned GitHub tasks unless the owner changes this rule.

## 2. Canonical storage and authority

| System | Responsibility | Boundary |
|---|---|---|
| **Google Drive — TO WORLD** | Private/working source library, controlling World Bible, original media, native production documents, and production masters | Not a Git repository or automatic mirror of GitHub |
| **GitHub — IsekaiSensei/to-world-open-crew** | Public-safe game design, code, schemas, technical records, and owner-cleared implementation references | Not a duplicate World Bible or a home for private media |
| **Google Photos** | Personal/family photo archive | Not a TO WORLD production-media mirror |
| **ChatGPT conversations / Library** | Recovery of owner statements, source context, and conversation history | Not a second project database or substitute for controlling sources |

The controlling World Bible in Drive remains the canon authority. GitHub is the public-safe technical and implementation record. Link records across systems when appropriate; do not mirror entire files or silently make one system authoritative over the other.

**Storage rules remain in force:** no artwork or image payloads in GitHub; no code in Google Drive. Preserve private identity references, original media, production masters, and private asset mappings in their authorized storage.

## 3. Authorized GitHub agents

### ChatGPT — primary GitHub maintainer

- Default author for repository changes assigned by the owner.
- Reads the current README, this protocol, and the exact source files before proposing or making changes.
- Makes scoped, additive changes and records exact paths, commit IDs, and readback results.
- Does not claim Drive access or verification unless a Drive connector or owner-supplied source actually provides it.

### Grok — authorized GitHub collaborator

- May independently read and review repository sources and diffs when its own connected GitHub access permits.
- Is the designated second-agent reviewer for ChatGPT-authored changes.
- May author a change when the owner explicitly assigns that task to Grok. During that task, Grok is the sole writer and ChatGPT is the reviewer.
- Must use the same source, provenance, scope, and completion-receipt rules in this document.

**Access verification:** ChatGPT's connected session verified repository read access and push permission on 27 December 2026. Grok is owner-designated, but its actual connection and permissions must be verified in Grok's own session. Do not claim Grok read or write access merely because it is authorized by this policy.

### All other AI agents

Gemini, Meta, and other agents are not assigned GitHub work under this protocol. Do not ask them to import, clone, pack, summarize, edit, review, or synchronize this repository. Do not create Repomix bundles, ZIP snapshots, or other repository handoff packages for them. Their separate products or services may be used only under separate owner direction; that does not grant them a GitHub role.

The Gemini consumer GitHub importer is not part of this workflow. A static repository import is not a live connection, not a write path, and not an independent repository review.

## 4. One-writer rule: no conflicting notes or simultaneous edits

**One task, one author, one active write lane.**

- Default: ChatGPT authors; Grok reviews.
- When the owner assigns authorship to Grok: Grok authors; ChatGPT reviews.
- The reviewer does not edit the same paths while the author is working.
- Do not run overlapping writes to the same file or branch.
- Do not create competing agent summaries, duplicate note files, shadow indexes, or parallel versions of the same source.
- Do not add a new document merely to preserve an assistant's explanation when an existing source file or approved handoff location is appropriate.
- Preserve each file's established format. Do not normalize every project's notes into a different agent's preferred style.
- Record the change in the commit and, where useful, the existing issue or pull request. Do not append generic AI commentary to unrelated project records.

If two sources conflict, stop and identify the exact conflict and provenance. Do not silently reconcile or choose the version that is easiest to edit.

## 5. Standard change workflow

1. **Read first:** inspect `README.md`, `CHECK_MY_MEMORY.md`, this protocol, and the exact controlling source and target files.
2. **Define scope:** record the owner's requested change, permitted paths, protected paths, source authority, and expected result. Do not enlarge the task.
3. **Check current state:** read the current branch, target file, blob/commit SHA, and existing changes before writing.
4. **Assign one author:** establish whether ChatGPT or Grok is the writer. The other agent is read-only for the affected paths.
5. **Stage the change:** use a focused branch for non-trivial edits. Preserve existing content and make only the authorized change. Do not write directly to `main` for canon-sensitive or multi-file work.
6. **Review the actual diff:** the second agent opens the exact branch, files, and diff. A repository snapshot or an earlier summary does not count as review.
7. **Read back:** reopen the saved files and verify the final contents, links, and commit. State what was actually tested.
8. **Owner acceptance:** do not merge or publish canon-sensitive changes without the owner's approval. A commit is not proof of deployment or runtime success.

If the reviewer cannot access the branch or file, report **NOT VERIFIED**. Do not invent a successful QC result.

## 6. Provenance and source integrity

Use the established provenance labels where relevant:

- `OWNER-STATED`
- `OWNER-SUPPLIED`
- `OWNER-APPROVED`
- `ASSISTANT-PROPOSED`
- `INFERENCE`
- `UNVERIFIED`
- `SUPERSEDED`

Owner statements and owner-supplied source materials control. An assistant's summary, interpretation, proposal, repetition, or lack of objection does not establish owner approval.

Preserve original prompts and source passages. Add clearly marked material only where the owner requested it. Do not silently rewrite, normalize, or replace original source material. Research and crosswalks remain research until explicitly approved for canon.

## 7. Protected files and non-destructive operations

- `ORDERS.md` and `AGENTS.md` are protected. Do not modify them without the exact owner authorization phrase **“Admiral Override”** and the required owner procedure.
- Issue #21 remains **EXPORT / VERIFY ONLY — NO WIPE**.
- No deletion, wipe, destructive cleanup, history rewrite, or irreversible reorganization is authorized by this protocol.
- Do not change repository visibility, branch protections, access controls, deployment settings, or secrets as part of ordinary content cleanup.
- If a protected file is not present at the inspected path, report that result; do not recreate it.

## 8. Completion receipt

Every GitHub task must return a short, verifiable receipt:

- **Task / handoff ID**
- **Author:** ChatGPT or Grok
- **Reviewer:** ChatGPT or Grok, or NOT VERIFIED
- **Source files read**
- **Branch and base commit**
- **Exact paths changed**
- **Commit SHA and direct links**
- **Readback performed**
- **What was preserved**
- **Tests actually run**
- **Unverified items or owner decisions still needed**

Avoid vague claims such as “cleaned up,” “synced,” “published,” or “fully verified” without the corresponding evidence.

## 9. Access failures

When GitHub access fails, record the agent, exact repository/path, requested operation (read, write, review, or publish), timestamp, and exact error. Distinguish public visibility from authenticated write permission. A read connection does not imply write access; an owner-designated agent does not automatically have a working connector.

Do not infer a deliberate platform block from a missing connector, snapshot importer, unsupported operation, stale authorization, or indexing delay. Report the observed failure and its scope.

## 10. Operating rule

**ChatGPT and Grok are the only designated AI collaborators for this repository. One writes; the other reviews. The owner controls scope and approval. Preserve sources, use one record per purpose, verify every change, and do not create competing project authorities.**
