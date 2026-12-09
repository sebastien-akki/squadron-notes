# Notes

Private notes for each Squadron project, next to your agents.

## Use

- Click **Notes** in an agent's toolbar. The panel lists the notes of the agent's project, pinned ones first, then newest first, with a search box. Each row shows how far its checklist has gone and has its own pin button.
- **Open items**, at the top of the list, gathers the unticked `- [ ]` lines of every note, three per note. Tick one to save it in its note; **Undo** unticks it.
- **New note** opens an empty note. The first line is its title. Every change is saved as you type; a failed save offers **Retry**.
- **Read** shows the note with its Markdown: headings, lists, bold, code, `https://` links that open in your browser, and checklists ticked with one click. **Edit** shows the text. **Escape** goes back to the list.
- **Put the note in my message** adds the whole note to the message you are writing to the agent; with text selected, it becomes **Put the selection in my message**.
- **Delete** asks in the note, naming it, with **Cancel**.
- Agents can call `notes_list`, `notes_read` and `notes_append`. Claude Code asks you before each call. When an agent adds to a note you are writing, both texts are kept.

Notes stay in Squadron, on this computer. They are never written to the project's repository.

## What it asks Squadron for

Nothing: no program, no network, no access to your agents or projects. The notes live in the extension's storage, keyed by the project's opaque id, so renaming or moving the project keeps them. Squadron keeps 1 MB for the extension; a note holds 100,000 characters at most, and the panel says so when the storage is full.

## Build

```sh
rustup target add wasm32-wasip2
cargo test
cargo build --release --target wasm32-wasip2
```

Then in Squadron: Settings › Extensions › Add an extension › A folder on this computer, and choose this folder. Each build reloads it.
