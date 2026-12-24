import { mkdtempSync } from "node:fs";
import { access, mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { ExtensionServerApi } from "@intentic/extension-api";
import { expect, test } from "vitest";
import { installsStore } from "./installs.ts";

// The host's document, held in memory: what matters here is what is written, not how.
const hosting = () => {
    const workspaceRoot = mkdtempSync(join(tmpdir(), `issues-installs-`));
    const document: ExtensionServerApi[`document`] = (_path, { fallback }) => {
        let value = fallback();
        return { read: async () => value, update: async (change) => (value = change(value)) };
    };
    return { workspaceRoot, api: { workspaceRoot, document } };
};

test(`loads are counted per site, newest first, whether written yet or not`, async () => {
    const { api } = hosting();
    const store = installsStore(api, () => undefined);
    store.record(`bugs`, `https://a.example`, true, 1_000);
    store.record(`bugs`, `https://a.example`, true, 2_000);
    await store.flush();
    store.record(`bugs`, `https://b.example`, false, 3_000);
    store.record(`bugs`, `https://a.example`, true, 1_500);
    expect(await store.list(`bugs`)).toEqual([
        { origin: `https://b.example`, allowed: false, lastSeenAt: 3_000, loads: 1 },
        { origin: `https://a.example`, allowed: true, lastSeenAt: 1_500, loads: 3 },
    ]);
    expect(await store.list(`other`)).toEqual([]);
});

test(`the probes kept beside the inbox before are carried over once, and that file is gone`, async () => {
    const { workspaceRoot, api } = hosting();
    const old = join(workspaceRoot, `.intentic/records/issue-installs.json`);
    await mkdir(join(workspaceRoot, `.intentic/records`), { recursive: true });
    await writeFile(old, JSON.stringify({ bugs: { "https://a.example": { allowed: true, lastSeenAt: 1_000, loads: 7 } } }));
    const store = installsStore(api, () => undefined);
    expect(await store.list(`bugs`)).toEqual([{ origin: `https://a.example`, allowed: true, lastSeenAt: 1_000, loads: 7 }]);
    await expect(access(old)).rejects.toThrow();
});
