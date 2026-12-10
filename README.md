# Notes

Private notes for each Squadron project, next to your agents, and a Notes page for those tied to no project.

## Use

- Click **Notes** in an agent's toolbar. The panel lists the notes of the agent's project, pinned ones first, then newest first, with a search box. Each row shows how far its checklist has gone and has its own pin button.
- **Open items**, at the top of the list, gathers the unticked `- [ ]` lines of every note, three per note. Tick one to save it in its note; **Undo** unticks it.
- **New note** opens an empty note. The first line is its title. Every change is saved as you type; a failed save offers **Retry**.
- **Read** shows the note with its Markdown: headings, lists, bold, code, `https://` links that open in your browser, and checklists ticked with one click. **Edit** shows the text. **Escape** goes back to the list.
- **Put the note in my message** adds the whole note to the message you are writing to the agent; with text selected, it becomes **Put the selection in my message**.
- **Delete** asks in the note, naming it, with **Cancel**.
- **Notes outside projects**, in the panel, opens the **Notes** page of the header's Extensions menu, or says where to find it when Squadron refuses: your notes tied to no project, the list on the left and the open note on the right. There the main button is **Copy the note** (or **Copy the selection**), since no agent is attached.
- **Move out of the project**, in a note's header, moves it to the Notes page; on that page, **Move to a project** puts it in the project you pick. Both offer **Undo**.
- Agents can call `notes_list`, `notes_read` and `notes_append`. Claude Code asks you before each call. With `outside: true` they reach the notes outside projects, which they are told to do only when you ask. When an agent adds to a note you are writing, both texts are kept.

Notes stay in Squadron, on this computer. They are never written to the project's repository.

## What it asks Squadron for

`projects: ["read"]`: the names of your projects and their opaque ids, so that **Move to a project** on the Notes page can list them. Never their folders. No program, no network, no access to your agents. The notes live in the extension's storage, keyed by the project's opaque id, so renaming or moving the project keeps them. Squadron keeps 1 MB for the extension; a note holds 100,000 characters at most, and the panel says so when the storage is full.

## Build

```sh
rustup target add wasm32-wasip2
cargo test
cargo build --release --target wasm32-wasip2
```

Then in Squadron: Settings › Extensions › Add an extension › A folder on this computer, and choose this folder. Each build reloads it.
