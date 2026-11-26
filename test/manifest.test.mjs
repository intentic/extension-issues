import assert from "node:assert/strict";
import { access, constants, readFile, stat } from "node:fs/promises";
import { test } from "node:test";
import { ExtensionManifestSchema, extensionIdOf } from "@intentic/extension-manifest";

/* The manifest against the rules the daemon enforces at install time, with the published schema, not a copy of it. */

const here = (path) => new URL(`../${path}`, import.meta.url);
const manifest = JSON.parse(await readFile(here(`intentic-extension.json`), `utf8`));

test(`parses with the published schema and installs under the identity the listing names`, () => {
    const parsed = ExtensionManifestSchema.parse(manifest);
    assert.equal(extensionIdOf(parsed), `intentic.issues`);
    assert.match(parsed.engines.intentic, /^\^2\./u, `a caret range on a major the host has never heard of is refused silently`);
});

/* The entry is the file the host fetches and imports from a blob URL; in the monorepo this extension had none. */
test(`every path the manifest promises exists`, async () => {
    assert.equal(manifest.entry, `dist/extension.js`);
    const promised = [manifest.entry, manifest.server].filter((path) => path !== undefined);
    for (const card of manifest.contributes?.capabilities ?? []) {
        promised.push(card.skill);
    }
    for (const path of promised) {
        await access(here(path), constants.R_OK).catch(() => assert.fail(`${path} is missing: run \`pnpm build\` before publishing`));
    }
});

/* The daemon only prepends the directory to PATH, so a mode-644 file is a command that cannot run. */
test(`every shipped tool is executable`, async (t) => {
    const bin = manifest.contributes?.bin;
    if (bin === undefined) {
        t.skip(`no bin contribution`);
        return;
    }
    const { readdir } = await import(`node:fs/promises`);
    const tools = await readdir(here(bin));
    assert.ok(tools.length > 0, `${bin} ships no tools`);
    for (const tool of tools) {
        const mode = (await stat(here(`${bin}/${tool}`))).mode;
        assert.ok(mode & 0o111, `${tool} is not executable`);
        assert.match(await readFile(here(`${bin}/${tool}`), `utf8`), /^#!\/usr\/bin\/env node\n/u);
    }
});

/* The Agent SDK recognises a plugin by this file alone; a directory without it installs clean and teaches nothing. */
test(`the agent contribution is a Claude Code plugin`, async (t) => {
    const plugin = manifest.contributes?.agent?.path;
    if (plugin === undefined) {
        t.skip(`no agent contribution`);
        return;
    }
    await access(here(`${plugin}/.claude-plugin/plugin.json`), constants.R_OK);
});

/* The bug reporter's template moved here from the sandbox's own catalogue (2026-11-26): it is offered while this
   extension, where the reports land, is on. It fires on this extension's own `issues` source, and opens the dialog
   rather than saving one, since an intake with no allowed sites admits nobody. */
test(`it offers the bug reporter's template on its own issues source, to configure before it is saved`, () => {
    const template = (manifest.contributes?.automationTemplates ?? []).find((entry) => entry.id === `bug-reports`);
    assert.deepEqual(template?.trigger, { kind: `listener`, provider: `issues`, eventType: `crash` });
    assert.equal(template?.offer, `configure`);
    assert.match(template?.prompt ?? ``, /EVIDENCE TO READ/u);
});

/* The intake left the daemon for this extension the same day: the `issues` source is its listener now, and anyone on the
   internet reaches it, which holds its wakes to the owner's floor for a stranger's report. */
test(`its listener is the issues source, declared reachable by strangers' reports`, () => {
    const { listener } = ExtensionManifestSchema.parse(manifest).contributes ?? {};
    assert.equal(listener?.provider, `issues`);
    assert.equal(listener?.strangers ?? manifest.contributes.listener.strangers, `report`);
    assert.deepEqual(
        listener?.events.map((event) => event.type),
        [`crash`, `report`, `detection`],
    );
});

/* The paths customers' pages already call: the reporter, an intake's settings and the report, the written one behind a
   proof of work, each scoped to an intake and admitted by its allowed origins or its key. The daemon forwards its old
   /intake/ paths onto exactly these, so renaming one breaks every embedded snippet. */
test(`its public door answers the paths the reporter and the daemon's forward call`, () => {
    const routes = new Map(manifest.contributes.publicRoutes.map((route) => [route.path, route]));
    assert.deepEqual([...routes.keys()], [`sdk.js`, `*/config`, `*/report`, `*/written`]);
    assert.equal(routes.get(`*/report`)?.origins, `listed`);
    assert.equal(routes.get(`*/report`)?.key, true);
    assert.equal(routes.get(`*/written`)?.proofOfWork, true);
    assert.equal(routes.get(`*/config`)?.automation, true);
    assert.ok(manifest.permissions.fires.includes(`account-report`), `the daemon hands account reports to this handler`);
});

/* What the sandbox's own intake did before the move (extension API 2.54.0): an intake that opts in lets its key admit a
   browser on a site it did not list, and what every page load fetches (the reporter, an intake's settings) counts no day,
   so a busy site's page views cannot shut the door its reports come through. */
test(`its report routes honour an intake's keyFromBrowsers, and what a page loads counts no day`, () => {
    const routes = new Map(manifest.contributes.publicRoutes.map((route) => [route.path, route]));
    assert.equal(routes.get(`*/report`)?.keyFromBrowsers, true);
    assert.equal(routes.get(`*/written`)?.keyFromBrowsers, true);
    assert.equal(routes.get(`sdk.js`)?.dailyMax, `none`);
    assert.equal(routes.get(`*/config`)?.dailyMax, `none`);
    assert.equal(routes.get(`*/report`)?.dailyMax, 100_000);
    assert.match(manifest.engines.intentic, /^\^2\.54\./u);
});
