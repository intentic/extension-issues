# intentic-issues

Installs as **`intentic.issues`**, from the registry (Extensions → Browse) or by repository URL at a commit. A
first-party intentic extension that is LISTED rather than baked into the sandbox: a sandbox is itself without it,
so it arrives only where someone reaches for it. Moved out of the monorepo at `intentic/intentic@41f72ba4aae6`
(`_extensions/issues` there; this repository is where it lives now).

**Issues** — the inbox of bugs the owner's own users hit, arriving from the reporter SDK embedded on their
sites and apps: the intake, the grouping, the inbox and the agent woken on what matters. Since 2026-11-26 all of it is
this extension's (`src/server`); the sandbox's daemon ran it as its `issues/` module until then and keeps only the doors
every extension gets, and account routing's half of a report another sandbox sends.

```mermaid
flowchart LR
    page["Customer page<br/>reporter SDK"] -->|"/door/intentic.issues/…<br/>the sandbox's protections"| door["public routes<br/>intake.ts"]
    other["Another sandbox<br/>of the account"] -->|"/account/report<br/>daemon checks the pass"| fire["fire: account-report<br/>account.ts"]
    door --> store(["inbox<br/>.intentic/records/issues/"])
    fire --> store
    store -->|"new or escalated"| wake["listener message<br/>wake.ts"]
    wake -->|"/listeners/issues/dispatch"| agent["the intake's automation<br/>held to the bug-report floor"]
    view["Issues view"] -->|"/x/intentic.issues"| routes["routes.ts"]
    routes --> store
    routes -->|"Investigate: POST /agent as the presser"| agent2["a turn as that person"]
```

## What this page is, and is not

- **The list is groups, not events.** A crash that hit a thousand browsers is *one row with a count*, because
  the backend fingerprints every report before storing it (`src/server/fingerprint.ts`, the daemon's exact rule, so a
  group kept its id across the move). That is what makes the page readable at all, and it is also why the count is
  the number to sort your afternoon by.
- **The bug reporter's automation template and its source are this extension's** (2026-11-26): "Bug reports" fires on
  this extension's own `issues` listener, which declares `strangers: "report"`, so its wakes are held to the owner's
  floor for a stranger's report, and opens the dialog to configure, since an intake with no allowed sites admits nobody.
- **Nothing in the views creates an issue.** Reports arrive at the public door and the backend writes them. The views
  triage: put an agent on one, file it away, reopen it, forget it. That is the difference from Drafts, which this page
  is otherwise shaped like — a draft is *authored* by the agent and approved here.
- **What came back is the loudest thing on the page.** The backend reopens a resolved group when it happens
  again, so an open row that has already had a turn is a fix that did not hold. It gets a warning tone and a
  "Came back" badge; a merely new crash gets neither, because new is the resting state of this list.
- **The evidence opens under the row.** Deciding whether a bug deserves a turn means reading the stack and the
  breadcrumbs, and a decision that needs a navigation is one people make from the title alone.

## Things worth knowing before you edit this

- **Everything in `IssueEvidence.vue` came from a stranger's browser** — the message, the stack, the sentence a
  person typed, the name they claim. It is rendered as text, never as markup, and the reporter's name carries
  the word *unverified* because nothing signed it.
- **`open` rows deliberately carry no status badge.** They are the majority of the list; a badge on every row
  is a badge nobody reads. `issueText.ts` owns that judgment and is tested for it.
- **`SplitView` and `DisclosureRow` have no default slot.** Body content goes in `#detail` and expanded row
  content in `#below`; a bare child of either is silently dropped, which renders as a heading with nothing
  under it. Both are easy to write and impossible to notice in a diff.
- **On a host with an Inbox (protocol 2.81.0), its bugs are the Inbox's** (2026-12-19, `src/inboxSource.ts`): an open
  bug is the owner's move under *Your users*, or under *Other sandboxes* when another sandbox of the account sent it;
  one being looked at is the agent's; resolved and ignored ones stay on this view only. A row opens this view with the
  bug's evidence open (`?issue=`), its press is Investigate (the module's own, so a refusal is said in both places), and
  this view leaves the rail for the Inbox's tile. `api.inbox` is typed in `src/inboxApi.ts` until the pinned
  `@intentic/extension-api` moves past it, and read as optional, so an older host still draws this view's own tile.
- **The badge reads from module state, not from the view** (`extension.ts`). A count that only updated while
  somebody was already reading the inbox could never tell them anything — and, since the badge is also what
  seats the rail tile, could never seat it either.
- **Ten-minute poll, not one.** Every way the number changes is a write under `.intentic/records/issues/`, and
  the manifest's `contributes.files` binding pushes those. The interval is only the frame nobody delivered.
- **Starting a turn is the maintainer floor**, and so is changing a row: the backend checks the caller the sandbox
  vouches for (`api.caller`), as the daemon's routes did. Below it the page is a read, which is exactly what a viewer is
  for. Investigate starts the turn *as the person who pressed it* (`api.daemon.asCaller`), held to their access, with
  the intake's own prompt and the issue's brief (`why: "asked"`).
- **One investigator per bug, whoever presses and from wherever** (2026-12-16). The backend marks the row
  `investigating`, with the run linked, *before* it asks the sandbox for the agent, one press at a time per issue, and
  answers a press on a row already being looked at with that run (`already: true`) instead of starting another. A
  refused start takes the mark back. The view's press lives in `src/investigations.ts`, module state per sandbox, and
  goes through the agents board's launch card (`api.chat.launchAgent`), so leaving the inbox before the answer neither
  loses the refusal nor re-arms the button. Before, the only guard was the view's own busy state, and a return or a
  second window started a second agent on the same bug.

## The backend

- **The public door** (`contributes.publicRoutes`, `src/server/intake.ts`): `sdk.js`, the reporter a page loads;
  `<intake>/config`, its settings, which also records which sites loaded it (`.intentic/records/issue-installs.json`);
  `<intake>/report`; and `<intake>/written`, the same report behind a proof of work, for an intake that asks one of a
  person's written report (never of a crash, which fires from a dying page). The sandbox checks, before the backend
  hears a call: the intake exists on this source and is on, a browser's Origin is on its allowed sites or an app with
  none presented the intake's key (`?key=`, never seen here), or, for an intake whose trigger says `keyFromBrowsers`, a
  browser on a site it did not list presented that key; the caller's minute, the body's size, the door's day and the
  proof. The reporter and an intake's settings count no day (`dailyMax: "none"`), since every page view loads them and a
  busy site's would otherwise shut the door its reports come through; their minute and size still hold. The backend
  adds the intake's own policy: its daily limit, grouping, and which reports wake anyone.
- **The wake** (`src/server/wake.ts`) is a message on this extension's own listener (`POST /listeners/issues/dispatch`,
  reached by the extension that owns the `issues` listener and no other), one thread per issue, with the brief in
  `extra`, naming the intake it came through (`automationId`), so that intake's automation alone hears it. The
  scheduler applies the automation's filters, the owner's floor, the day's ceiling and held wakes. The turn it opens is
  linked on the row, and so is the conversation a wake held for a person will run in, which the held frame names
  (`heldWake`); either stamps the count it was decided at, escalation's memory.
- **Account reports** (`src/server/account.ts`): a report another sandbox of the owner's account sends about a project
  this one claims is admitted by the daemon (the platform's pass) and handed here through the fires door
  (`permissions.fires: account-report`), which only the daemon reaches, so its sender is the platform's word. It files
  under the first intake switched on, or `account` when there is none.
- **The inbox's own shapes** are `src/wire.ts`: the files on disk are the ones the daemon wrote, and the published
  @intentic/sandbox-contract this builds against no longer carries them.

The four behaviours the move first could not keep came back with extension API 2.54.0 (2026-11-26), each a door or
listener option the sandbox enforces for any extension: `keyFromBrowsers` on the report routes (read off the intake's
trigger, where the sandbox moved a stored `issues.keyFromBrowsers`), no daily count on what a page loads, a message
naming its intake, and a held wake naming its conversation. The manifest asks for `^2.54.0`, so an older sandbox
refuses it rather than running it without them.

## Commands

```sh
./node_modules/.bin/vitest run
node --test test/*.test.mjs   # the manifest, and the BUILT bundles: dist/extension.js and dist/server.js
vue-tsc --noEmit
```

## Key files

- [src/server/server.ts](src/server/server.ts): the backend's activation, and the doors it serves.
- [src/server/intake.ts](src/server/intake.ts): the public routes and the filing every report goes through.
- [src/server/store.ts](src/server/store.ts): the inbox, one file per fingerprint, in the daemon's layout.
- [src/server/wake.ts](src/server/wake.ts): waking the intake's agent through the `issues` listener.
- [src/IssuesView.vue](src/IssuesView.vue): the inbox — three sections, in the order they owe a decision.
- [src/useIssues.ts](src/useIssues.ts): the query and the two triage mutations, against the backend.
- [src/investigations.ts](src/investigations.ts): Investigate's press, held by the module so it outlives the view.

## Building and publishing

```sh
pnpm install     # pnpm, not npm: pnpm-workspace.yaml carries the build approvals the install needs
pnpm build       # dist/ — the UI bundle the host blob-imports, the backend, and the reporter (vendor/issue-sdk.js)
pnpm typecheck
pnpm test        # the source (vitest), then the manifest and the BUILT bundle against a host stub (node --test)
```

`dist/` **is committed**: there is no build step at install time, so the sha you publish is literally the code
that runs in the owner's browser and backend. The reporter a customer's page loads is intentic/intentic's
`@intentic/issue-sdk`, built there and vendored here: `node scripts/sdk.mjs --from <its dist/sdk.js>` refreshes
`vendor/issue-sdk.js`, and every build copies it to `dist/sdk.js`. Build before the commit, or a stale `dist` publishes stale behaviour under a
sha whose source says otherwise; `test/activate.test.mjs` runs against `dist/`, never `src/`, for that reason.

Publishing is a commit on `main` and a pull request against
[`intentic/registry`](https://github.com/intentic/registry) moving this extension's listing to the new sha. The
listing pins a commit, so fixing the code and leaving the listing is the one failure that reaches nobody but the
installer: **bumping `engines` means opening the listing pull request in the same sitting.**

The bundle inlines `@intentic/sandbox-contract` and `@intentic/extension-manifest` (and zod with them), since the host
publishes only `vue`, `@tanstack/vue-query`, `@intentic/extension-api` and `@intentic/extension-ui` to an installed
bundle. The inbox's shapes are already `src/wire.ts`; the backend bundle (`dist/server.js`) inlines zod and nothing
of the contract, since only node builtins are provided to it. Since 2.0.0 (`engines.intentic` ^2.53.0) a host older
than the public door refuses the backend rather than half-running it, and its sandbox's own intake is the one it has.
