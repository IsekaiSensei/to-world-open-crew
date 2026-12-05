# TO WORLD Wiki

This folder is a static, data-driven encyclopedia. The layout and application are built once. Content is added as records, not by editing navigation or page templates.

## Run locally

From the repository root:

```bash
python3 world-book/build_index.py
python3 -m http.server 8000
```

Open `http://localhost:8000/world-book/`.

The build creates `world-book/data/index.json` from the record folders. The browser reads that index and renders the home page, article pages, category indexes, article tables of contents, source trails, gallery, and search.

## Add one article

Add one JSON file to `world-book/data/articles/`. Filename should match the stable `id`.

```json
{
  "id": "example-entry",
  "title": "Example Entry",
  "summary": "One-sentence description shown in lists and search suggestions.",
  "status": "Open Question",
  "provenance": "OWNER-SUPPLIED / SOURCE-NEEDS-REVIEW",
  "categories": ["world-foundations"],
  "tags": ["example", "search term"],
  "source_path": "path/to/public-source.md",
  "source_url": "https://raw.githubusercontent.com/IsekaiSensei/to-world-open-crew/main/path/to/public-source.md",
  "history_url": "https://github.com/IsekaiSensei/to-world-open-crew/commits/main/path/to/public-source.md"
}
```

Then run `python3 world-book/build_index.py`. The record automatically appears in All Pages, its categories, search, and related source views. Article content is loaded from the source path; do not copy private World Bible or Drive material into public records.

### Required fields
- `id`: stable, unique, URL-safe identity.
- `title`: human-facing article title.
- `summary`: short directory/search summary.
- `status`: one of `Canon`, `Owner Reconstruction`, `Proposal`, `Open Question`.
- `provenance`: separate origin/authority label. Preserve values such as `OWNER-STATED`, `OWNER-SUPPLIED`, `OWNER-APPROVED`, `ASSISTANT-PROPOSED`, `INFERENCE`, `UNVERIFIED`, `SUPERSEDED`.
- `categories`: list of IDs from `world-book/data/categories/`.
- `tags`: terms for indexing and filtering.

### Optional fields
- `source_path`: repository-relative public source path used by the build to index complete text.
- `source_url` and `history_url`: links to the maintained source and its history.
- `body`: short entry text or special renderer key such as `chapter-index`.
- `format`: set to `json` for a JSON source display.
- `featured`: set true to put the article on the home page.
- `note`: a bounded editorial note, especially for source gaps.

## Add one category

Add one JSON file to `world-book/data/categories/`:

```json
{
  "id": "new-category",
  "title": "New Category",
  "description": "What belongs in this shelf."
}
```

A category with zero articles is supported and displays a clear empty state. No template changes are needed.

## Add one gallery record

Add one JSON file to `world-book/data/gallery/`:

```json
{
  "id": "asset-id",
  "title": "Asset title",
  "description": "What the asset is.",
  "status": "Owner Reconstruction",
  "provenance": "OWNER-SUPPLIED / RIGHTS-REVIEWED",
  "image_url": "https://approved-public-host/path/image.webp",
  "alt": "Concise factual description of the image",
  "source_url": "https://approved-public-source"
}
```

Use only approved public image URLs. Do not put private art archives or unapproved source art into Git. An unresolved image URL is allowed; the gallery renders its metadata and an explicit placeholder.

## World Bible chapter index

`data/world-bible-chapters.json` contains the 37 catalog-supplied chapter titles and source IDs. It is an index only; chapter text remains in the owner-controlled World Bible document.

## Search and machine access

The generated `data/index.json` contains stable IDs, article records, tags, categories, provenance, source links, full-text search text from public source files, and gallery entries. It is the AI-readable index for the human-facing wiki.

## Review and publication boundary

The GitHub Actions workflow on this PR builds and validates the static wiki on pull requests. It does not publish GitHub Pages. Public release remains an owner decision. Google Drive records are not modified by the site build.
