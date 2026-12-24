import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

/* The BUILT backend against a host stub: it activates, serves what the manifest declares and nothing else, and its public
   door hands out the reporter that dist/ carries. */

const manifest = JSON.parse(await readFile(new URL(`../intentic-extension.json`, import.meta.url), `utf8`));
const { activateServer } = await import(`../dist/server.js`);

test(`the backend serves its public door, mounts its routes and takes only the fire it declares`, async () => {
    const served = {};
    const fires = [];
    const api = {
        apiVersion: `2.92.0`,
        workspaceRoot: await mkdtemp(join(tmpdir(), `issues-activate-`)),
        extensionDir: new URL(`..`, import.meta.url).pathname,
        stateDir: await mkdtemp(join(tmpdir(), `issues-state-`)),
        log: () => {},
        routes: { mount: (handler) => (served.routes = handler) },
        publicRoutes: { serve: (handler) => (served.door = handler) },
        automations: {
            onFire: (name) => {
                assert.ok(manifest.permissions.fires.includes(name), `fire "${name}" is not declared in permissions.fires`);
                fires.push(name);
                return { dispose: () => {} };
            },
        },
        caller: () => undefined,
        document: (_path, { fallback }) => {
            let value = fallback();
            return { read: async () => value, update: async (change) => (value = change(value)) };
        },
        problems: {
            source: ({ job }) => {
                assert.ok(manifest.contributes.modelRoles.some(({ id }) => id === job), `job "${job}" is not declared in contributes.modelRoles`);
                return { start: async () => ({ kind: `refused`, reason: `not here` }), wake: async () => undefined, dispose: () => {} };
            },
        },
        daemon: { json: async () => ({ automations: [] }), rpc: { agents: { list: async () => ({ agents: [] }) } } },
    };
    const activation = await activateServer(api);
    assert.deepEqual(fires, [`account-report`]);
    assert.equal(typeof served.routes, `function`);

    const sdk = await served.door(new Request(`http://door/sdk.js`), { route: `sdk.js`, at: 0 });
    assert.equal(sdk.status, 200);
    assert.equal(await sdk.text(), await readFile(new URL(`../dist/sdk.js`, import.meta.url), `utf8`));
    assert.equal((await served.routes(new Request(`http://backend/issues`))).status, 200);
    assert.deepEqual(await activation.health(), { state: `ok` });
    await activation.deactivate();
});
