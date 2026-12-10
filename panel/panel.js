const TEXTS = {
  en: {
    loading: 'Loading notes…',
    search: 'Search the notes',
    add: 'New note',
    emptyTitle: 'No notes for this project yet',
    emptyText: 'Notes stay in Squadron, on this computer, never in the repository. Your agents can read them, and add to them when you ask.',
    noMatch: (q) => `No note matches “${q}”`,
    noMatchText: 'The search looks through the whole text of every note.',
    clear: 'Clear the search',
    pinnedGroup: 'Pinned',
    notesGroup: 'Notes',
    openItems: 'Open items',
    ticked: 'Ticked ',
    undo: 'Undo',
    retry: 'Retry',
    allDone: 'Every checklist is done.',
    openNote: 'Open the note',
    more: (n) => `${n} more in this note`,
    progress: (done, all) => `${done} of ${all} items done`,
    pin: 'Pin',
    unpin: 'Unpin',
    pinHint: 'Pin to the top',
    pinNamed: (name) => `Pin ${name}`,
    unpinNamed: (name) => `Unpin ${name}`,
    back: 'Back to the notes',
    backHint: 'Back to the notes (Esc)',
    view: 'View',
    read: 'Read',
    edit: 'Edit',
    remove: 'Delete',
    removeNote: 'Delete the note',
    removeAsk: 'Delete this note',
    confirmBefore: 'Delete ',
    confirmAfter: '? It cannot be undone.',
    thisNew: 'this new note',
    cancel: 'Cancel',
    untitled: 'Untitled',
    placeholder: 'The first line is the title.',
    textLabel: 'Text of the note',
    insertNote: 'Put the note in my message',
    insertSelection: 'Put the selection in my message',
    insertHint: 'Adds it to the message you are writing to the agent',
    copyNote: 'Copy the note',
    copySelection: 'Copy the selection',
    copyHint: 'Copies it, to paste it in any message',
    copied: 'Copied.',
    outside: 'Notes outside projects',
    outsideHint: 'Opens the Notes page of the header, for notes tied to no project',
    pageEmptyTitle: 'No notes outside projects yet',
    pageEmptyText: 'For what belongs to no project: your week, prompts that work, a reading list. They stay in Squadron, on this computer.',
    pick: 'Open a note on the left, or start a new one.',
    close: 'Close the note',
    closeHint: 'Close the note (Esc)',
    moveOut: 'Move out of the project',
    moveOutHint: 'Moves it to the notes outside projects',
    moveTo: 'Move to a project',
    movedOut: 'Moved out of the project: ',
    movedTo: (p) => `Moved to ${p}: `,
    pageFailed: 'Open Notes from the Extensions menu, at the top of the window.',
    emptyNote: 'Empty note.',
    saving: 'Saving…',
    saved: 'Saved',
    inserted: 'Added to your message.',
    apart: 'The note had changed elsewhere: the other version is kept as a note of its own.',
    errors: {
      full: 'Not saved: the 1 MB Squadron keeps for Notes is full. Delete old notes.',
      long: 'Not saved: a note holds 100,000 characters at most.',
      missing: 'This note no longer exists.',
      unknown: 'Squadron could not do this. Close the panel and open it again.',
    },
  },
  fr: {
    loading: 'Chargement des notes…',
    search: 'Chercher dans les notes',
    add: 'Nouvelle note',
    emptyTitle: 'Pas encore de note pour ce projet',
    emptyText: 'Les notes restent dans Squadron, sur cet ordinateur, jamais dans le dépôt. Vos agents peuvent les lire, et les compléter quand vous le leur demandez.',
    noMatch: (q) => `Aucune note ne contient « ${q} »`,
    noMatchText: 'La recherche porte sur tout le texte de chaque note.',
    clear: 'Effacer la recherche',
    pinnedGroup: 'Épinglées',
    notesGroup: 'Notes',
    openItems: 'À faire',
    ticked: 'Cochée : ',
    undo: 'Annuler',
    retry: 'Réessayer',
    allDone: 'Toutes les cases sont cochées.',
    openNote: 'Ouvrir la note',
    more: (n) => (n > 1 ? `${n} autres dans cette note` : '1 autre dans cette note'),
    progress: (done, all) => `${done} sur ${all} cochées`,
    pin: 'Épingler',
    unpin: 'Désépingler',
    pinHint: 'Épingler en haut de la liste',
    pinNamed: (name) => `Épingler ${name}`,
    unpinNamed: (name) => `Désépingler ${name}`,
    back: 'Revenir aux notes',
    backHint: 'Revenir aux notes (Échap)',
    view: 'Affichage',
    read: 'Lire',
    edit: 'Modifier',
    remove: 'Supprimer',
    removeNote: 'Supprimer la note',
    removeAsk: 'Supprimer cette note',
    confirmBefore: 'Supprimer ',
    confirmAfter: ' ? C’est définitif.',
    thisNew: 'cette nouvelle note',
    cancel: 'Annuler',
    untitled: 'Sans titre',
    placeholder: 'La première ligne sert de titre.',
    textLabel: 'Texte de la note',
    insertNote: 'Mettre la note dans mon message',
    insertSelection: 'Mettre la sélection dans mon message',
    insertHint: 'L’ajoute au message que vous écrivez à l’agent',
    copyNote: 'Copier la note',
    copySelection: 'Copier la sélection',
    copyHint: 'La copie, pour la coller dans n’importe quel message',
    copied: 'Copiée.',
    outside: 'Notes hors projet',
    outsideHint: 'Ouvre la page Notes de l’en-tête, pour les notes liées à aucun projet',
    pageEmptyTitle: 'Pas encore de note hors projet',
    pageEmptyText: 'Pour ce qui n’appartient à aucun projet : votre semaine, des prompts qui marchent, une liste de lecture. Elles restent dans Squadron, sur cet ordinateur.',
    pick: 'Ouvrez une note à gauche, ou commencez-en une nouvelle.',
    close: 'Fermer la note',
    closeHint: 'Fermer la note (Échap)',
    moveOut: 'Sortir du projet',
    moveOutHint: 'La range dans les notes hors projet',
    moveTo: 'Mettre dans un projet',
    movedOut: 'Sortie du projet : ',
    movedTo: (p) => `Mise dans ${p} : `,
    pageFailed: 'Ouvrez Notes depuis le menu Extensions, en haut de la fenêtre.',
    emptyNote: 'Note vide.',
    saving: 'Enregistrement…',
    saved: 'Enregistrée',
    inserted: 'Ajoutée à votre message.',
    apart: 'La note avait changé ailleurs : l’autre version est gardée dans une note à part.',
    errors: {
      full: 'Non enregistrée : l’espace de 1 Mo que Squadron garde pour Notes est plein. Supprimez de vieilles notes.',
      long: 'Non enregistrée : une note fait 100 000 caractères au plus.',
      missing: 'Cette note n’existe plus.',
      unknown: 'Squadron n’a pas pu le faire. Fermez le panneau et rouvrez-le.',
    },
  },
}

let lang = [...(navigator.languages || []), navigator.language, 'en'].map((l) => (l || '').slice(0, 2).toLowerCase()).find((l) => l in TEXTS)
let T = TEXTS[lang]
document.documentElement.lang = lang

const h = (tag, props = {}, ...children) => {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'html') el.innerHTML = v
    else if (k in el && k !== 'list') el[k] = v
    else el.setAttribute(k, v)
  }
  el.append(...children.flat(9).filter((c) => c !== null && c !== undefined && c !== false && c !== ''))
  return el
}

const PATHS = {
  search: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  pin: '<path d="M5.5 2.5h5l-.8 4L12 9H4l2.3-2.5z"/><path d="M8 9v4.5"/>',
  trash: '<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/>',
  back: '<path d="M13 8H3.5M7.5 4 3.5 8l4 4"/>',
  send: '<path d="M2.5 8h8M7.5 4.5 11 8l-3.5 3.5M13.5 3v10"/>',
  check: '<path d="m3.5 8.5 3 3 6-7"/>',
  alert: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.5M8 10.6v.1"/>',
  note: '<path d="M4 2.5h5.5L12 5v8.5H4zM9.5 2.5V5H12M6 8h4M6 10.5h4"/>',
  edit: '<path d="m10 3.5 2.5 2.5L6 12.5H3.5V10z"/>',
  read: '<path d="M2 8s2.2-4 6-4 6 4 6 4-2.2 4-6 4-6-4-6-4z"/><circle cx="8" cy="8" r="1.6"/>',
  chevron: '<path d="m6 4 4 4-4 4"/>',
  out: '<path d="M9 3.5H3.5v9H9"/><path d="M7 8h6.5M11 5.5 13.5 8 11 10.5"/>',
  into: '<path d="M2.5 4.5a1 1 0 0 1 1-1h3L8 5h4.5a1 1 0 0 1 1 1v5.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z"/><path d="M6 9h4.5M8.5 7l2 2-2 2"/>',
  copy: '<rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5"/><path d="M10.5 5.5v-2h-7v7h2"/>',
  close: '<path d="m4 4 8 8M12 4l-8 8"/>',
  page: '<path d="M9 3h4v4M13 3 7.5 8.5"/><path d="M11 9.5v3.5H3V5h3.5"/>',
}
const icon = (name) =>
  h('span', { className: 'ico', 'aria-hidden': 'true', html: `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${PATHS[name]}</svg>` })

const plain = (s) => s.replace(/\*\*|`/g, '')

function reader(text, onToggle) {
  const linked = (s) => s.split(/(https:\/\/[^\s)]*[^\s).,;:!?])/).filter(Boolean).map((p) => (p.startsWith('https://') ? h('a', { href: p }, p) : p))
  const span = (s) => Md.inline(s).map((p) => (p.kind === 'code' ? h('code', {}, p.text) : p.kind === 'bold' ? h('strong', {}, p.text) : linked(p.text)))
  const pad = (b) => `margin-left: ${b.depth ? 24 : 0}px`
  const block = (b) => {
    switch (b.kind) {
      case 'head':
        return h(b.level === 1 ? 'h2' : b.level === 2 ? 'h3' : 'h4', {}, span(b.text))
      case 'task':
        return h('label', { className: 'task' + (b.done ? ' done' : ''), style: pad(b) }, h('input', { type: 'checkbox', checked: b.done, 'data-line': b.line, onchange: () => onToggle(b.line) }), h('span', {}, span(b.text)))
      case 'item':
        return h('div', { className: 'item', style: pad(b) }, h('span', { className: 'mark' }, b.mark), h('span', {}, span(b.text)))
      case 'code':
        return h('pre', {}, b.text)
      case 'text':
        return h('p', {}, span(b.text))
      default:
        return h('div', { className: 'gap' })
    }
  }
  return text.trim() ? Md.parse(text).map(block) : [h('p', { className: 'muted' }, T.emptyNote)]
}

const Store = (() => {
  const me = Math.random().toString(36).slice(2)
  const send = (type, extra = {}) => squadron.send({ ...extra, type, to: me })
  const subs = []
  const pending = {}
  let seq = 0
  let timer = 0
  let creating = false
  const S = { project: null, scope: 'project', projects: [], moved: null, notes: null, draft: null, status: { text: '' } }
  const emit = (why) => subs.forEach((cb) => cb(why))
  const say = (text, kind = '', about = '') => {
    S.status = { text, ok: kind === 'ok', error: kind === 'error', about }
    emit('status')
  }

  const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean)
  S.title = (text) => (lines(text)[0] || '').replace(/^#+\s*/, '').slice(0, 80) || T.untitled
  S.preview = (text) => (lines(text)[1] || '').replace(/^[-*+] (\[[ xX]\] )?/, '').slice(0, 140)
  S.tasks = (text) => Md.parse(text).filter((b) => b.kind === 'task')
  S.when = (at) => {
    const rel = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' })
    const m = Math.round((at - Date.now()) / 60000)
    if (m > -1) return rel.format(0, 'minute')
    if (m > -60) return rel.format(m, 'minute')
    if (m > -1440) return rel.format(Math.round(m / 60), 'hour')
    if (m > -10080) return rel.format(Math.round(m / 1440), 'day')
    return new Date(at).toLocaleDateString(lang, { month: 'short', day: 'numeric' })
  }

  S.on = (cb) => subs.push(cb)
  S.note = (id) => (S.notes || []).find((n) => n.id === id)
  S.open = (id) => {
    S.flush()
    const n = id ? S.note(id) : null
    S.draft = { id: n ? n.id : '', base: n ? n.text : '', text: n ? n.text : '' }
    say('')
    emit('draft')
  }
  S.close = () => {
    S.flush()
    S.draft = null
    say('')
    emit('draft')
  }
  S.type = (text) => {
    S.draft.text = text
    say(T.saving)
    clearTimeout(timer)
    timer = setTimeout(S.flush, 400)
  }
  // A new note waits for its id before a second save, so it is never created twice.
  S.flush = () => {
    clearTimeout(timer)
    timer = 0
    const d = S.draft
    if (!d || d.text === d.base) return
    if (!d.id && (creating || !d.text.trim())) return
    if (!d.id) creating = true
    pending[++seq] = { draft: d, text: d.text, base: d.base }
    send('save', { id: d.id, base: d.base, text: d.text, seq })
    d.base = d.text
  }
  S.retry = () => S.flush()
  S.toggle = (id, line) => {
    if (S.draft && S.draft.id === id) {
      S.type(Md.toggle(S.draft.text, line))
      return emit('merged')
    }
    const n = S.note(id)
    if (!n) return
    const base = n.text
    n.text = Md.toggle(base, line)
    pending[++seq] = { draft: null, id, base }
    send('save', { id, base, text: n.text, seq })
    S.status = { text: '' }
    emit('notes')
  }
  S.pin = (id, pinned) => {
    const n = S.note(id)
    if (!n) return
    n.pinned = pinned
    S.notes.sort((a, b) => b.pinned - a.pinned || b.at - a.at)
    send('pin', { id, pinned })
    emit('notes')
  }
  S.remove = (id) => {
    if (S.draft && S.draft.id === id) {
      clearTimeout(timer)
      S.draft.deleted = true
      S.draft = null
      emit('draft')
    }
    if (!id) return
    S.notes = S.notes.filter((n) => n.id !== id)
    send('delete', { id })
    emit('notes')
  }
  S.insert = (text) => text.trim() && send('insert', { text })
  S.say = say
  S.page = () => (say(''), send('page'))
  S.move = (id, from, to, back = false) => {
    if (S.draft && S.draft.id === id) {
      S.flush()
      S.draft = null
      emit('draft')
    }
    S.moved = null
    send('move', { id, from, into: to, back })
  }
  S.start = () => send('ready')

  squadron.on((msg) => {
    if (!msg || (msg.to !== me && msg.to !== '*')) return
    switch (msg.type) {
      case 'init':
        S.project = msg.project
        S.scope = msg.scope || 'project'
        S.projects = msg.projects || []
        S.notes = msg.notes
        return emit('notes')
      case 'list': {
        S.notes = msg.notes
        const d = S.draft
        const fresh = d && S.note(d.id)
        if (fresh && d.text === d.base && !timer && fresh.text !== d.text) {
          d.text = d.base = fresh.text
          emit('merged')
        }
        if (d && d.id && !fresh && d.text === d.base && !timer) {
          S.draft = null
          emit('draft')
        }
        return emit('notes')
      }
      case 'changed':
        if (msg.project === S.project) send('list')
        return
      case 'saved': {
        S.notes = msg.notes
        const p = pending[msg.seq]
        delete pending[msg.seq]
        const d = p && p.draft
        if (d) {
          if (!d.id) {
            d.id = msg.note.id
            creating = false
            if (d.deleted) send('delete', { id: d.id })
          }
          if (msg.note.text !== p.text) {
            const added = msg.note.text.startsWith(p.text.trimEnd()) ? msg.note.text.slice(p.text.trimEnd().length) : ''
            d.text = d.text === p.text ? msg.note.text : d.text + added
            d.base = msg.note.text
            if (d === S.draft) emit('merged')
          }
          if (d === S.draft) {
            if (d.text !== d.base) S.flush()
            say(msg.apart ? T.apart : T.saved, msg.apart ? '' : 'ok')
          }
        }
        return emit('notes')
      }
      case 'moved':
        S.notes = msg.notes
        S.moved = msg.back ? null : { id: msg.note.id, title: S.title(msg.note.text), from: msg.from, to: msg.into }
        return emit('notes')
      case 'deleted':
      case 'pinned':
        S.notes = msg.notes
        return emit('notes')
      case 'inserted':
        return say(T.inserted, 'ok')
      case 'error': {
        const p = pending[msg.seq]
        delete pending[msg.seq]
        if (p && p.draft) {
          creating = false
          p.draft.base = p.base
        }
        if (p && p.id && S.note(p.id)) S.note(p.id).text = p.base
        return say(T.errors[msg.message] || T.errors.unknown, 'error', msg.for)
      }
    }
  })
  addEventListener('pagehide', () => S.flush())
  document.addEventListener('visibilitychange', () => document.hidden && S.flush())
  return S
})()

const app = document.getElementById('app')
const ui = { query: '', mode: 'edit', confirm: false, sel: false, tick: null, menu: false }
let box = null
const wide = () => Store.scope === 'outside'

function statusLine() {
  const s = Store.status
  return h('div', { className: 'status' + (s.error ? ' error' : s.ok ? ' ok' : ''), role: s.error ? 'alert' : 'status' }, s.error ? icon('alert') : s.ok ? icon('check') : null, h('span', {}, s.text))
}

function selection() {
  if (box) return box.value.slice(box.selectionStart, box.selectionEnd)
  const s = getSelection()
  return s.rangeCount && app.querySelector('.md')?.contains(s.anchorNode) ? String(s) : ''
}

function emptyState(title, text, ...actions) {
  return h('div', { className: 'empty' }, h('div', { className: 'empty-ico' }, icon('note')), h('h2', {}, title), h('p', {}, text), h('div', { className: 'actions' }, actions))
}

function row(n) {
  const tasks = Store.tasks(n.text)
  const done = tasks.filter((t) => t.done).length
  const name = Store.title(n.text)
  return h(
    'li',
    { className: 'row', 'aria-current': Store.draft && Store.draft.id === n.id ? 'true' : null },
    h(
      'button',
      { className: 'open', onclick: () => open(n.id) },
      h('span', { className: 't' }, name),
      h('span', { className: 'p' }, plain(Store.preview(n.text))),
      h(
        'span',
        { className: 'meta' },
        tasks.length ? h('span', { className: 'tasks mono', title: T.progress(done, tasks.length) }, h('span', { className: 'bar' }, h('i', { style: `width:${(100 * done) / tasks.length}%` })), `${done}/${tasks.length}`) : null,
        h('span', { className: 'when' }, Store.when(n.at)),
      ),
    ),
    h('button', { className: 'ghost icon small pin', 'aria-pressed': String(n.pinned), 'aria-label': n.pinned ? T.unpinNamed(name) : T.pinNamed(name), title: n.pinned ? T.unpin : T.pinHint, onclick: () => Store.pin(n.id, !n.pinned) }, icon('pin')),
  )
}

function openItems() {
  const groups = Store.notes.map((n) => ({ n, open: Store.tasks(n.text).filter((t) => !t.done) })).filter((g) => g.open.length)
  const total = groups.reduce((a, g) => a + g.open.length, 0)
  const t = ui.tick
  const s = Store.status
  const bar =
    t && s.error && s.about === 'save'
      ? h('div', { className: 'undo error', role: 'alert' }, icon('alert'), h('span', {}, s.text), h('button', { className: 'small', onclick: () => Store.toggle(t.id, t.line) }, T.retry))
      : t && t.done
        ? h('div', { className: 'undo', role: 'status' }, icon('check'), h('span', {}, T.ticked, h('b', {}, t.text)), h('button', { id: 'undo', className: 'small', onclick: untick }, T.undo))
        : null
  if (!total && !bar) return null
  const item = (n, t) =>
    h('label', { className: 'task', style: t.depth ? 'margin-left: 24px' : '' }, h('input', { type: 'checkbox', 'data-line': `${n.id}:${t.line}`, onchange: () => tick(n, t) }), h('span', {}, plain(t.text)))
  return h(
    'section',
    { className: 'group', 'aria-label': T.openItems },
    h('h2', { className: 'label' }, T.openItems, h('span', { className: 'mono count' }, total)),
    bar,
    total
      ? h(
          'div',
          { className: 'items' },
          groups.map(({ n, open: items }) =>
            h(
              'div',
              { className: 'igroup' },
              h('button', { className: 'ititle', title: T.openNote, onclick: () => open(n.id) }, h('span', {}, Store.title(n.text)), icon('chevron')),
              items.slice(0, 3).map((t) => item(n, t)),
              items.length > 3 ? h('button', { className: 'small ghost more', onclick: () => open(n.id) }, T.more(items.length - 3), icon('chevron')) : null,
            ),
          ),
        )
      : h('p', { className: 'quiet' }, T.allDone),
  )
}

function tick(n, t) {
  ui.tick = { id: n.id, line: t.line, text: plain(t.text), done: true }
  Store.toggle(n.id, t.line)
  ;(app.querySelector(`[data-line^="${n.id}:"]`) || document.getElementById('undo'))?.focus()
}

function untick() {
  const t = ui.tick
  t.done = false
  Store.toggle(t.id, t.line)
  app.querySelector(`[data-line="${t.id}:${t.line}"]`)?.focus()
}

const projectName = (id) => (Store.projects.find((p) => p.id === id) || {}).name || ''

function movedBar() {
  const m = Store.moved
  if (!m) return null
  return h(
    'div',
    { className: 'undo', role: 'status' },
    icon('check'),
    h('span', {}, m.to ? T.movedTo(projectName(m.to)) : T.movedOut, h('b', {}, m.title)),
    h('button', { id: 'unmove', className: 'small', onclick: () => Store.move(m.id, m.to, m.from, true) }, T.undo),
  )
}

function pageBar() {
  const s = Store.status
  return s.error && s.about === 'page' ? h('div', { className: 'undo error', role: 'alert' }, icon('alert'), h('span', {}, T.pageFailed)) : null
}

function listView() {
  const q = ui.query.toLowerCase()
  const shown = Store.notes.filter((n) => !q || n.text.toLowerCase().includes(q))
  const group = (label, notes) =>
    notes.length > 0 && h('section', { className: 'group', 'aria-label': label }, h('h2', { className: 'label' }, label, h('span', { className: 'mono count' }, notes.length)), h('ul', { className: 'rows' }, notes.map(row)))
  const search = h('input', {
    type: 'search',
    placeholder: T.search,
    'aria-label': T.search,
    value: ui.query,
    oninput: (e) => {
      ui.query = e.target.value
      render()
    },
  })
  const newNote = () => h('button', { className: 'primary', onclick: () => open(null) }, icon('plus'), T.add)
  const outside = () => (wide() ? null : h('button', { title: T.outsideHint, onclick: Store.page }, icon('page'), T.outside))
  const top = h('div', { className: 'top' }, h('label', { className: 'search' }, icon('search'), search), outside(), newNote())
  if (!Store.notes.length) return [pageBar(), movedBar(), wide() ? emptyState(T.pageEmptyTitle, T.pageEmptyText, newNote()) : emptyState(T.emptyTitle, T.emptyText, outside(), newNote())]
  if (!shown.length) return [top, emptyState(T.noMatch(ui.query), T.noMatchText, h('button', { onclick: () => ((ui.query = ''), render()) }, T.clear))]
  return [top, pageBar(), movedBar(), q || wide() ? null : openItems(), group(T.pinnedGroup, shown.filter((n) => n.pinned)), group(T.notesGroup, shown.filter((n) => !n.pinned))]
}

function moveButton(d) {
  if (!wide())
    return h('button', { className: 'ghost icon', disabled: !d.id, 'aria-label': T.moveOut, title: T.moveOutHint, onclick: () => Store.move(d.id, Store.project, '') }, icon('out'))
  const toggle = h('button', { id: 'moveto', className: 'ghost icon', disabled: !d.id, 'aria-haspopup': 'menu', 'aria-expanded': String(ui.menu), 'aria-label': T.moveTo, title: T.moveTo, onclick: () => setMenu(!ui.menu) }, icon('into'))
  const menu = ui.menu && h('div', { className: 'menu', role: 'menu', 'aria-label': T.moveTo }, h('p', { className: 'label' }, T.moveTo), Store.projects.map((p) => h('button', { role: 'menuitem', onclick: () => ((ui.menu = false), Store.move(d.id, '', p.id)) }, p.name)))
  return h('div', { className: 'pop' }, toggle, menu)
}

function head() {
  const d = Store.draft
  const n = Store.note(d.id)
  const pinned = !!(n && n.pinned)
  const tab = (mode, label, ico) => h('button', { role: 'tab', className: 'tab', 'aria-selected': String(ui.mode === mode), onclick: () => setMode(mode) }, icon(ico), label)
  return [
    wide() ? null : h('button', { className: 'ghost icon', 'aria-label': T.back, title: T.backHint, onclick: back }, icon('back')),
    h('h1', {}, d.text.trim() ? Store.title(d.text) : T.add),
    h('div', { className: 'tabs', role: 'tablist', 'aria-label': T.view }, tab('read', T.read, 'read'), tab('edit', T.edit, 'edit')),
    h('button', { className: 'ghost icon', disabled: !d.id, 'aria-pressed': String(pinned), 'aria-label': pinned ? T.unpin : T.pin, title: pinned ? T.unpin : T.pinHint, onclick: () => Store.pin(d.id, !pinned) }, icon('pin')),
    moveButton(d),
    h('button', { className: 'ghost icon', 'aria-label': T.removeNote, title: T.remove, onclick: askDelete }, icon('trash')),
    wide() ? h('button', { className: 'ghost icon', 'aria-label': T.close, title: T.closeHint, onclick: back }, icon('close')) : null,
  ]
}

function copy(text) {
  const done = () => Store.say(T.copied, 'ok')
  const fallback = () => {
    const t = h('textarea', { value: text, style: 'position: fixed; opacity: 0' })
    document.body.append(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    document.getElementById('insert')?.focus()
    ok ? done() : Store.say(T.errors.unknown, 'error')
  }
  navigator.clipboard ? navigator.clipboard.writeText(text).then(done, fallback) : fallback()
}

function foot() {
  const d = Store.draft
  if (ui.confirm)
    return h(
      'div',
      { className: 'confirm', role: 'alertdialog', 'aria-label': T.removeAsk },
      h('span', { className: 'q' }, T.confirmBefore, h('b', {}, d.text.trim() ? Store.title(d.text) : T.thisNew), T.confirmAfter),
      h('button', { id: 'cancel', onclick: () => ((ui.confirm = false), paint('foot')) }, T.cancel),
      h('button', { className: 'danger', onclick: () => ((ui.confirm = false), Store.remove(d.id)) }, T.remove),
    )
  const take = () => (selection().trim() ? selection() : d.text)
  return h(
    'div',
    { className: 'foot-row' },
    statusLine(),
    Store.status.error && d.text !== d.base ? h('button', { className: 'ghost', onclick: Store.retry }, T.retry) : null,
    wide()
      ? h('button', { id: 'insert', className: 'primary', title: T.copyHint, onclick: () => take().trim() && copy(take()) }, icon('copy'), h('span', {}, insertLabel()))
      : h('button', { id: 'insert', className: 'primary', title: T.insertHint, onclick: () => Store.insert(take()) }, icon('send'), h('span', {}, insertLabel())),
  )
}

function page() {
  const d = Store.draft
  if (ui.mode === 'edit') {
    box = h('textarea', { className: 'body', value: d.text, placeholder: T.placeholder, spellcheck: true, 'aria-label': T.textLabel, oninput: (e) => Store.type(e.target.value), onblur: () => Store.flush() })
    return box
  }
  box = null
  return h('div', { className: 'md reader' }, reader(d.text, (line) => Store.toggle(d.id, line)))
}

// Repaint only the header, footer and list while typing, so the textarea keeps its caret.
function paint(part) {
  const at = (sel, fill) => {
    const el = app.querySelector(sel)
    if (el) keepFocus(el, () => el.replaceChildren(...[].concat(fill()).filter(Boolean)))
  }
  if (!part || part === 'head') at('.head', head)
  if (!part || part === 'foot') at('.foot', foot)
  if (part === 'page') at('.page', page)
  if (part === 'side') at('.side', listView)
}

function keepFocus(el, fn) {
  const all = () => [...el.querySelectorAll('button, input, textarea, a')]
  const was = document.activeElement
  const i = all().indexOf(was)
  const line = was?.dataset?.line
  fn()
  if (was && was.isConnected) return
  if (line && el.querySelector(`[data-line="${line}"]`)) return el.querySelector(`[data-line="${line}"]`).focus()
  if (i >= 0) (all()[i] || all()[all().length - 1])?.focus()
}

function noteView() {
  return [h('div', { className: 'note' }, h('header', { className: 'head' }, head()), h('div', { className: 'page' }, page()), h('footer', { className: 'foot' }, foot()))]
}

function pageView() {
  if (!Store.notes.length && !Store.draft) return listView()
  const idle = () => [openItems() || h('div', { className: 'pick' }, icon('note'), h('p', {}, T.pick))]
  return [h('div', { className: 'panes' }, h('aside', { className: 'side' }, listView()), h('section', { className: 'pane' }, Store.draft ? noteView() : idle()))]
}

const insertLabel = () => (wide() ? (ui.sel ? T.copySelection : T.copyNote) : ui.sel ? T.insertSelection : T.insertNote)

document.addEventListener('selectionchange', () => {
  const sel = !!(Store.draft && selection().trim())
  if (sel === ui.sel) return
  ui.sel = sel
  const label = document.querySelector('#insert span:last-child')
  if (label) label.textContent = insertLabel()
})

function setMenu(on) {
  ui.menu = on
  paint('head')
  ;(on ? app.querySelector('.menu [role=menuitem]') : document.getElementById('moveto'))?.focus()
}

document.addEventListener('click', (e) => ui.menu && !e.target.closest('.pop') && setMenu(false))

function askDelete() {
  ui.confirm = true
  paint('foot')
  document.getElementById('cancel').focus()
}

function setMode(mode) {
  Store.flush()
  ui.mode = mode
  paint('head')
  paint('page')
  if (box) box.focus()
}

function open(id) {
  ui.confirm = false
  ui.sel = false
  ui.tick = null
  ui.menu = false
  Store.moved = null
  if (!id) ui.mode = 'edit'
  Store.open(id)
  if (box) box.focus()
}

function back() {
  ui.confirm = false
  ui.menu = false
  Store.close()
}

function render() {
  box = null
  if (Store.notes === null) return app.replaceChildren(h('div', { className: 'loading' }, h('div', { className: 'spinner' }), h('p', {}, T.loading)))
  const view = Store.draft ? 'note' : 'list'
  app.className = wide() ? 'wide' : Store.draft ? 'editing' : ''
  const fill = () => app.replaceChildren(...(wide() ? pageView() : Store.draft ? noteView() : listView()).filter(Boolean))
  const was = app.dataset.view
  if (was === view) return keepFocus(app, fill)
  app.dataset.view = view
  fill()
  if (was) (box || document.getElementById('unmove') || app.querySelector('.head [aria-selected=true], input[type=search]'))?.focus()
}

Store.on((why) => {
  if (!Store.draft || why === 'draft' || !app.querySelector('.note')) return render()
  if (why === 'merged') {
    if (!box) return paint('page')
    const [a, b] = [box.selectionStart, box.selectionEnd]
    box.value = Store.draft.text
    return box.setSelectionRange(a, b)
  }
  paint('head')
  paint('side')
  if (!ui.confirm) paint('foot')
})

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return
  if (ui.menu) return setMenu(false)
  if (!Store.draft) return
  if (ui.confirm) {
    ui.confirm = false
    return paint('foot')
  }
  back()
})

// Squadron before 0.86 has no squadron.language: the page keeps the system's language.
squadron.language?.((l) => {
  if (!(l in TEXTS) || l === lang) return
  lang = l
  T = TEXTS[l]
  document.documentElement.lang = l
  render()
})
render()
Store.start()
