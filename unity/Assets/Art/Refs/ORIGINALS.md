# GERTECH Unity art-reference handling

Art references and production images are not stored in this Git repository. This file documents the local workflow only.

## Where references belong

Keep original artwork, full-resolution images, video, audio, and production masters in their authorized private media storage. This repository does not define or publish private storage paths, folder IDs, private filenames, or asset-catalog details.

When a Unity visual pass needs a reference, copy the authorized image into the matching local folder under:

`unity/Assets/Art/Refs/`

Optional subfolders include `batch2/`, `crops/`, and `characters/`. The local reference files are ignored by Git. Do not add image binaries, screenshots, base64 strings, packed image JSON, or other encoded artwork to the repository.

## Missing references

Reference images are optional. The Editor bootstrap loads an image only when the local file exists and skips missing textures. The procedural geometry, materials, stations, and scene construction remain available without reference plates. Image-backed plates and flipbooks appear only when their authorized local source images are present.

## Textual reference index

See [LOOK_MAP.md](LOOK_MAP.md) for the text-only subject map and the Unity/Godot reference-number distinction. The map describes visual targets; it does not substitute for the actual images or assert that any image is present locally.
