import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { runInNewContext } from "node:vm";
import test from "node:test";

const source = readFileSync(new URL("./atlas-app-server.mjs", import.meta.url), "utf8");
const environmentFunction = source.slice(source.indexOf("function createTerminalEnvironment("), source.indexOf("function clampTerminalDimension("));
const environment = (options = {}) => runInNewContext(`(${environmentFunction})`, {
  process: { platform: options.platform ?? "linux", env: options.env ?? {} },
  terminalSshHost: options.sshHost ?? "",
})(Boolean(options.ssh), Boolean(options.theme));

test("local standard prompt works with and without a configured SSH profile", () => {
  for (const sshHost of ["", "configured.example"]) {
    const env = environment({ sshHost, env: { PS1: "inherited", ATLAS_TERMINAL_TOKEN: "fixture", SUPERVISOR_TOKEN: "fixture" } });
    assert.equal(env.PS1, "\\u@\\h:\\w\\$ ");
    assert.equal(env.ATLAS_TERMINAL_TOKEN, undefined);
    assert.equal(env.SUPERVISOR_TOKEN, "fixture");
  }
});

test("SSH keeps its remote prompt and does not inherit Supervisor credentials", () => {
  const env = environment({ ssh: true, env: { PS1: "existing", SUPERVISOR_TOKEN: "fixture" } });
  assert.equal(env.PS1, "existing");
  assert.equal(env.SUPERVISOR_TOKEN, undefined);
});

test("selected Oh My Posh themes and Windows prompts remain unchanged", () => {
  assert.equal(environment({ theme: true, env: { PS1: "existing" } }).PS1, "existing");
  assert.equal(environment({ platform: "win32", env: { PS1: "existing" } }).PS1, "existing");
});

const bash = process.platform === "win32" ? "C:/Program Files/Git/bin/bash.exe" : "/bin/bash";
test("Bash expands actual identity and updates the directory after cd", { skip: !existsSync(bash) }, () => {
  const script = 'PS1="$TEST_PROMPT"; cd /; printf "%s\\n" "${PS1@P}"; id -un; uname -n; id -u; cd /tmp; printf "%s\\n" "${PS1@P}"';
  const result = spawnSync(bash, ["--noprofile", "--norc", "-c", script], {
    env: { ...process.env, TEST_PROMPT: environment().PS1 }, encoding: "utf8", timeout: 15000,
  });
  assert.equal(result.status, 0, result.stderr);
  const [rootPrompt, user, host, uid, tmpPrompt] = result.stdout.trimEnd().split(/\r?\n/);
  const suffix = uid === "0" ? "#" : "$";
  const shortHost = host.split(".")[0];
  assert.equal(rootPrompt.trimEnd(), `${user}@${shortHost}:/${suffix}`);
  assert.equal(tmpPrompt.trimEnd(), `${user}@${shortHost}:/tmp${suffix}`);
});
