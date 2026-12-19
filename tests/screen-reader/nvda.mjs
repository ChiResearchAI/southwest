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

const env = {
  windows: sh("cmd /c ver"),
  chrome: sh('reg query "HKCU\\Software\\Google\\Chrome\\BLBeacon" /v version'),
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
  current.events.push({ input: label + (err ? ` [Guidepup error: ${err}]` : ""), at: eastern(), spoken: log.slice(before) });
  return log.slice(before).join(" | ");
}

try {
  await nvda.start();
  const k = nvda.keyboardCommands;

  step(0, "Setup: open the page in a new Chrome window with NVDA running", "");
  await capture("(open page, wait 6s, no input)", async () => { sh(`start "" chrome --user-data-dir="%TEMP%\\sr-chrome" --no-first-run --no-default-browser-check --disable-sync --disable-features=SigninInterceptBubble --new-window "${URL}"`); await wait(6000); });
  await capture("F5 (refresh, wait 5s)", async () => { await nvda.press("F5"); await wait(5000); });

  step(1, "Go to top of page, press Tab once", 'Hear "Skip to main content, link"');
  await capture("Control + Home (top of page)", () => nvda.press("Control+Home"));
  await capture("Tab", () => nvda.press("Tab"));

  step(2, "Enter on skip link, then Down Arrow (browse mode)", 'Hear heading "Apply for Tech Helps"');
  await capture("Enter", () => nvda.press("Enter"));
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
md += `- Windows: ${env.windows}\n- Chrome: ${env.chrome}\n- NVDA: portable copy installed by Guidepup (see NVDA's About dialog for the exact version)\n- Guidepup: ${env.guidepup}\n- Started: ${env.startedEastern}\n- Finished: ${env.finishedEastern}\n\n`;
md += `Phrases below are NVDA's spoken output exactly as logged by Guidepup, separated by " | ". Pass/fail is left for a human to mark against each check.\n\n`;
for (const s of steps) {
  md += `## Step ${s.n}: ${s.action}\n\nCheck: ${s.check}\n\n`;
  for (const e of s.events) md += `- **${e.input}** (${e.at}): ${e.spoken.length ? e.spoken.map((p) => `"${p}"`).join(" | ") : "_(nothing spoken)_"}\n`;
  md += "\n";
}
writeFileSync(`${OUT}/nvda-${SITE}-log.md`, md);
console.log(md);
