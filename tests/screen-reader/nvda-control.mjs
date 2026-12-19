// Drives real NVDA on Windows in Chrome through the Tech Helps form test script.
// Records every phrase NVDA speaks, verbatim, per step. No paraphrasing.
import { nvda } from "@guidepup/guidepup";
import { execSync } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";

const URL = process.env.TEST_URL || "https://chiresearchai.github.io/southwest/community/tech-helps-application.html";
const OUT = process.env.OUT_DIR || ".";
const SITE = process.env.SITE_NAME || "community";
const sh = (c) => { try { return execSync(c, { encoding: "utf8" }).trim(); } catch (e) { return `ERROR: ${e.message.split("\n")[0]}`; } };
const eastern = () => new Date().toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "long" });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ps = (c) => sh(`powershell -NoProfile -Command "${c.replace(/"/g, '\\"')}"`);

// Ground truth for focus: ask Chrome (via its debugging port) which element has focus.
// This is separate from what NVDA speaks and is logged as a "focus probe".
async function focusProbe() {
  try {
    const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
    const t = targets.find((x) => x.type === "page" && /tech-helps-application|anchor-control/.test(x.url));
    if (!t) return "no page target";
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
    const expr = "(() => { const a = document.activeElement; return (a.tagName.toLowerCase() + (a.id ? '#' + a.id : '')) + ' | url hash: ' + (location.hash || '(none)'); })()";
    const res = await new Promise((r) => { ws.onmessage = (m) => r(JSON.parse(m.data)); ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: expr, returnByValue: true } })); });
    ws.close();
    return res.result?.result?.value ?? JSON.stringify(res);
  } catch (e) { return "probe failed: " + e.message; }
}

const env = {
  windows: `${ps("(Get-CimInstance Win32_OperatingSystem).Caption")} (${sh("cmd /c ver")})`,
  chrome: ps("(Get-Item (Get-ItemProperty 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\App Paths\\chrome.exe').'(default)').VersionInfo.ProductVersion"),
  guidepup: JSON.parse(readFileSync(new globalThis.URL("./node_modules/@guidepup/guidepup/package.json", import.meta.url), "utf8")).version,
  startedEastern: eastern(),
};

const steps = [];
let current;
const step = (n, action, check) => { current = { n, action, check, events: [] }; steps.push(current); };
async function capture(label, fn) {
  const before = (await nvda.spokenPhraseLog()).length;
  let err;
  try { await fn(); } catch (e) { err = String(e.message || e); }
  await wait(1500);
  const log = await nvda.spokenPhraseLog();
  const focus = await focusProbe();
  current.events.push({ input: label + (err ? ` [Guidepup error: ${err}]` : ""), at: eastern(), spoken: log.slice(before), focus });
  return log.slice(before).join(" | ");
}

try {
  await nvda.start();
  env.nvda = ps("$p = (Get-Process nvda -ErrorAction SilentlyContinue | Select-Object -First 1).Path; if ($p) { (Get-Item $p).VersionInfo.ProductVersion } else { 'nvda process not found' }");
  step(0, "Setup: open the control page in Chrome", "");
  await capture("(open page, wait 6s, no input)", async () => { sh(`start "" chrome --user-data-dir="%TEMP%\\sr-chrome" --remote-debugging-port=9222 --no-first-run --no-default-browser-check --disable-sync --new-window "${URL}"`); await wait(6000); });
  await capture("F5 (refresh, wait 5s)", async () => { await nvda.press("F5"); await wait(5000); });

  async function arrowTo(re) {
    let said = "";
    for (let i = 0; i < 40 && !re.test(said); i++) said = await capture("Down Arrow", () => nvda.press("ArrowDown"));
    return re.test(said);
  }
  async function cdp(expr) {
    const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
    const t = targets.find((x) => x.type === "page" && /anchor-control/.test(x.url));
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise((r) => { ws.onopen = r; });
    await new Promise((r) => { ws.onmessage = r; ws.send(JSON.stringify({ id: 9, method: "Runtime.evaluate", params: { expression: expr } })); });
    ws.close();
  }

  step("A", "Static same-page link, nothing else focused: arrow to it, press Enter", "Focus moves to input#fa");
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Alpha link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("B", "Static same-page link inside a focused tabindex=-1 container: focus container, arrow to link, Enter", "Focus moves to input#fb");
  await capture("Focus container B (script)", () => cdp("document.getElementById('boxb').focus()"));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Bravo link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("C", "Link added by script to a hidden container that is shown and focused (no click handler)", "Focus moves to input#fc");
  await capture("Show Charlie (script click)", () => cdp("document.getElementById('showc').click()"));
  await capture("(wait 2s)", () => wait(2000));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Charlie link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("D", "Like C, with a click handler that cancels navigation and focuses the field", "Focus moves to input#fd");
  await capture("Show Delta (script click)", () => cdp("document.getElementById('showd').click()"));
  await capture("(wait 2s)", () => wait(2000));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Delta link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("E", "Echo case (see fixture)", "Focus moves to input#fe");
  await capture("Show Echo (script click)", () => cdp("document.getElementById('showe').click()"));
  await capture("(wait 2s)", () => wait(2000));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Echo link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("F", "Foxtrot case (see fixture)", "Focus moves to input#ff");
  await capture("Show Foxtrot (script click)", () => cdp("document.getElementById('showf').click()"));
  await capture("(wait 2s)", () => wait(2000));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Foxtrot link/)) await capture("Enter on link", () => nvda.press("Enter"));

  step("G", "Golf case (see fixture)", "Focus moves to input#fg");
  await capture("Show Golf (script click)", () => cdp("document.getElementById('showg').click()"));
  await capture("(wait 2s)", () => wait(2000));
  await capture("Control + Home", () => nvda.press("Control+Home"));
  if (await arrowTo(/Golf link/)) await capture("Enter on link", () => nvda.press("Enter"));
} catch (e) {
  steps.push({ n: "ERROR", action: String((e && e.stack) || e), check: "", events: [] });
} finally {
  env.fullLog = await nvda.spokenPhraseLog().catch(() => []);
  await nvda.stop().catch(() => {});
  env.finishedEastern = eastern();
}

let md = `# NVDA same-page link control (Windows, Chrome, Guidepup)\n\nPage: ${URL}\n\n- Windows: ${env.windows}\n- Chrome: ${env.chrome}\n- NVDA: ${env.nvda}\n- Started: ${env.startedEastern}\n- Finished: ${env.finishedEastern}\n\n"Focus probe" is the element Chrome reports as focused, read through its debugging port; it is not speech.\n\n`;
for (const s of steps) {
  md += `## Case ${s.n}: ${s.action}\n\nExpected: ${s.check}\n\n`;
  for (const e of s.events) md += `- **${e.input}** (${e.at}): ${e.spoken.length ? e.spoken.map((p) => `"${p}"`).join(" | ") : "_(nothing spoken)_"}${e.focus ? ` — focus probe: \`${e.focus}\`` : ""}\n`;
  md += "\n";
}
writeFileSync(`${OUT}/nvda-control-log.md`, md);
console.log(md);
