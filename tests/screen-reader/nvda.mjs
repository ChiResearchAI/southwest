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
    const t = targets.find((x) => x.type === "page" && /tech-helps-application/.test(x.url));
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
  const k = nvda.keyboardCommands;
  env.nvda = ps("$p = (Get-Process nvda -ErrorAction SilentlyContinue | Select-Object -First 1).Path; if ($p) { (Get-Item $p).VersionInfo.ProductVersion + ' (' + $p + ')' } else { 'nvda process not found' }");

  step(0, "Setup: open the page in a new Chrome window with NVDA running", "");
  await capture("(open page, wait 6s, no input)", async () => { sh(`start "" chrome --user-data-dir="%TEMP%\\sr-chrome" --remote-debugging-port=9222 --no-first-run --no-default-browser-check --disable-sync --disable-features=SigninInterceptBubble --new-window "${URL}"`); await wait(6000); });
  await capture("F5 (refresh, wait 5s)", async () => { await nvda.press("F5"); await wait(5000); });

  step(1, "Go to top of page (Control + Home)", 'Hear "Skip to main content, link"');
  await capture("Control + Home (top of page)", () => nvda.press("Control+Home"));

  step(2, "Enter on skip link, then Down Arrow (browse mode)", 'Focus moves to main; hear heading "Apply for Tech Helps"');
  await capture("Enter (on skip link)", () => nvda.press("Enter"));
  for (let i = 0; i < 3; i++) await capture("Down Arrow", () => nvda.next());

  step(3, "NVDA + F7 (Elements List), choose Headings", "Headings listed in sensible order");
  await capture("NVDA + F7", () => nvda.perform(k.browseModeElementsList));
  await capture("Alt + H (Headings type)", () => nvda.press("Alt+H"));
  await capture("Tab (to the list)", () => nvda.press("Tab"));
  for (let i = 0; i < 9; i++) await capture("Down Arrow (next heading in list)", () => nvda.press("ArrowDown"));
  await capture("Escape (close Elements List)", () => nvda.press("Escape"));

  step("3b", "Cross-check: H (next heading) from top of page", "Heading order");
  await capture("Control + Home (top of page)", () => nvda.press("Control+Home"));
  for (let i = 0; i < 9; i++) await capture("H", () => nvda.nextHeading());

  step(4, "Refresh (nothing filled), then Tab to the first text field", 'Hear field label and "required"');
  await capture("F5 (refresh, wait 5s)", async () => { await nvda.press("F5"); await wait(5000); });
  let said = "";
  for (let i = 0; i < 8 && !/first name/i.test(said); i++) said = await capture("Tab", () => nvda.press("Tab"));

  step(5, "Keep tabbing through radio-button questions", "Each group's question read with first choice");
  said = "";
  for (let i = 0; i < 40 && !/submit/i.test(said); i++) said = await capture("Tab", () => nvda.press("Tab"));

  step(6, "On Submit (nothing filled), press Enter", 'Focus jumps to "There is a problem with your application"');
  await capture("Enter", () => nvda.press("Enter"));
  await capture("(wait 2s, no input)", () => wait(2000));

  step(7, "Down Arrow (browse mode) through error list", "Each error read as a link naming the field");
  for (let i = 0; i < 6; i++) await capture("Down Arrow", () => nvda.next());

  step(8, "Enter on first error link", "Focus moves to field; error message read");
  said = "";
  for (let i = 0; i < 8 && !/first name/i.test(said); i++) said = await capture("Up Arrow (back to first error link)", () => nvda.previous());
  await capture("Enter on link", () => nvda.press("Enter"));
  await capture("(wait 1s, no input)", () => wait(1000));
  await capture("NVDA + Tab (report current focus)", () => nvda.press("Insert+Tab"));
  step("8a", "Space on the first error link (another browse-mode way to activate)", "Focus moves to First name field");
  await capture("Space on link", () => nvda.press("Space"));
  await capture("(wait 1s, no input)", () => wait(1000));
  step("8c", "Tab from the error summary to the first error link, then Enter", "Focus moves to First name field");
  await capture("Tab", () => nvda.press("Tab"));
  await capture("Enter", () => nvda.press("Enter"));
  await capture("(wait 1s, no input)", () => wait(1000));
  await capture("Shift + Tab, Shift + Tab (back toward the error links)", async () => { await nvda.press("Shift+Tab"); await nvda.press("Shift+Tab"); });
  step("8b", "Same check by mouse click on the first error link (no NVDA key handling)", "Focus moves to First name field");
  await capture("Escape (browse mode)", () => nvda.press("Escape"));
  await capture("Click first error link via Chrome", async () => {
    const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
    const t = targets.find((x) => x.type === "page" && /tech-helps-application/.test(x.url));
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise((r) => { ws.onopen = r; });
    await new Promise((r) => { ws.onmessage = r; ws.send(JSON.stringify({ id: 2, method: "Runtime.evaluate", params: { expression: "document.querySelector('#error-list a').click()" } })); });
    ws.close();
  });
  await capture("(wait 2s, no input)", () => wait(2000));
  await capture("Down Arrow", () => nvda.next());
  await capture("Down Arrow", () => nvda.next());
} catch (e) {
  steps.push({ n: "ERROR", action: String((e && e.stack) || e), check: "", events: [] });
} finally {
  env.fullLog = await nvda.spokenPhraseLog().catch(() => []);
  await nvda.stop().catch(() => {});
  env.finishedEastern = eastern();
}

writeFileSync(`${OUT}/nvda-${SITE}-log.json`, JSON.stringify({ env, steps }, null, 2));
let md = `# NVDA run: Tech Helps application (Windows, Chrome, automated with Guidepup)\n\nPage: ${URL}\n\n`;
md += `- Windows: ${env.windows}\n- Chrome: ${env.chrome}\n- NVDA: ${env.nvda}\n- Guidepup: ${env.guidepup}\n- Started: ${env.startedEastern}\n- Finished: ${env.finishedEastern}\n\n`;
md += `Phrases below are NVDA's spoken output exactly as logged by Guidepup, separated by " | ". "Focus probe" is the element Chrome reports as focused after each input, read through Chrome's debugging port; it is not speech. Pass/fail is left for a human to mark against each check.\n\n`;
for (const s of steps) {
  md += `## Step ${s.n}: ${s.action}\n\nCheck: ${s.check}\n\n`;
  for (const e of s.events) md += `- **${e.input}** (${e.at}): ${e.spoken.length ? e.spoken.map((p) => `"${p}"`).join(" | ") : "_(nothing spoken)_"}${e.focus ? ` — focus probe: \`${e.focus}\`` : ""}\n`;
  md += "\n";
}
writeFileSync(`${OUT}/nvda-${SITE}-log.md`, md);
console.log(md);
