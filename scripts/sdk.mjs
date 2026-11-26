// The bug reporter a customer's page loads (dist/sdk.js, served at /door/intentic.issues/sdk.js by the backend) is the
// intentic/intentic repository's @intentic/issue-sdk, built there (`_sandbox/issue-sdk`, `pnpm build`) and vendored here
// as vendor/issue-sdk.js, so this repository builds without that one. Runs last in `pnpm build`, after the two vite builds
// have emptied and refilled dist/.
//
//   node scripts/sdk.mjs                    copy the vendored bundle into dist/
//   node scripts/sdk.mjs --from <sdk.js>    vendor a freshly built bundle first, then copy it
import { copyFile, mkdir } from "node:fs/promises";
import { parseArgs } from "node:util";

const VENDORED = new URL(`../vendor/issue-sdk.js`, import.meta.url);
const SERVED = new URL(`../dist/sdk.js`, import.meta.url);

const { values } = parseArgs({ options: { from: { type: `string` } } });
if (values.from !== undefined) {
    await copyFile(values.from, VENDORED);
}
await mkdir(new URL(`../dist/`, import.meta.url), { recursive: true });
await copyFile(VENDORED, SERVED);
