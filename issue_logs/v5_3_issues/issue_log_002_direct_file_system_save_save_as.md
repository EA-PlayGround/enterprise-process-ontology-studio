# ISSUE-002: Direct File System Access Save / Save As & Open Integration

- **Status:** Resolved / Verified in `v5.4`
- **Target Version:** `v5.4` (frozen from `working3`)
- **Component:** File I/O (`saveProjectJson`, `saveProjectAsJson`, `openProjectJson`)
- **Severity / Priority:** High (Workflow & Data Integrity)

## Problem Statement (v5.3)
Saving a project always triggered a browser download rather than updating the opened `.proj.json` file directly, creating duplicate downloads during iterative modeling.

## Resolution (v5.4)
1. Added `currentProjectFileHandle` tracking with `window.showSaveFilePicker` and `window.showOpenFilePicker` when running in a secure context (`supportsFileSystemSave()`).
2. Implemented `saveProjectJson()` to write directly back to the active file handle (with read/write permission checks), falling back cleanly to download when unavailable.
3. Implemented `saveProjectAsJson()` and synced project name and `#saved-filename-badge` from the chosen filename.
4. Added standard keyboard shortcuts: `Ctrl/Cmd+N` (New), `Ctrl/Cmd+O` (Open), `Ctrl/Cmd+S` (Save), and `Ctrl/Cmd+Shift+S` (Save As).

## Verification
- Opening and saving a `.proj.json` file updates the file in place on supported browsers.
- Graceful fallback download works when the File System Access API is unavailable.