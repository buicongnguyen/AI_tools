import { spawn } from "node:child_process";

const root = process.cwd();
const baseURL = "http://127.0.0.1:48137";
const server = spawn(process.execPath, ["scripts/serve-static.mjs", "48137"], {
  cwd: root,
  stdio: "ignore"
});

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
let ready = false;
for (let attempt = 0; attempt < 50; attempt += 1) {
  try {
    const response = await fetch(`${baseURL}/index.html`);
    if (response.ok) { ready = true; break; }
  } catch {
    await delay(100);
  }
}

if (!ready) {
  server.kill();
  console.error("Static browser-test server did not become ready.");
  process.exit(1);
}

const tests = spawn(process.execPath, ["node_modules/@playwright/test/cli.js", "test", ...process.argv.slice(2)], {
  cwd: root,
  env: { ...process.env, PLAYWRIGHT_BASE_URL: baseURL },
  stdio: "inherit"
});
const exitCode = await new Promise((resolve) => tests.once("exit", (code) => resolve(code ?? 1)));
server.kill();
process.exit(exitCode);
