// Drives real macOS VoiceOver in Safari through the Tech Helps form test script.
// Records every phrase VoiceOver speaks, verbatim, per step. No paraphrasing.
import { voiceOver, macOSActivate } from "@guidepup/guidepup";
import { execSync } from "node:child_process";
import { writeFileSync, readFileSync } from "node:fs";

const URL = process.env.TEST_URL || "https://chiresearchai.github.io/southwest/community/tech-helps-application.html";
const OUT = process.env.OUT_DIR || ".";
const SITE = process.env.SITE_NAME || "community";
const sh = (c) => { try { return execSync(c, { encoding: "utf8" }).trim(); } catch (e) { return `ERROR: ${e.message.split("\n")[0]}`; } };
const eastern = () => new Date().toLocaleString("en-US", { timeZone: "America/New_York", dateStyle: "full", timeStyle: "long" });
const plist = (p) => sh(`/usr/libexec/PlistBuddy -c "Print CFBundleShortVersionString" "${p}"`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const env = {
  macOS: `${sh("sw_vers -productVersion")} (build ${sh("sw_vers -buildVersion")})`,
  safari: plist("/Applications/Safari.app/Contents/Info.plist"),
  voiceOver: plist("/System/Library/CoreServices/VoiceOver.app/Contents/Info.plist"),
  guidepup: JSON.parse(readFileSync(new globalThis.URL("./node_modules/@guidepup/guidepup/package.json", import.meta.url), "utf8")).version,
  startedEastern: eastern(),
};

const steps = [];
let current;
let k;
const step = (n, action, check) => { current = { n, action, check, events: [] }; steps.push(current); };
async function capture(label, fn) {
  const before = (await voiceOver.spokenPhraseLog()).length;
  let err;
  try { await fn(); } catch (e) { err = String(e.message || e); }
  await wait(1500);
  const log = await voiceOver.spokenPhraseLog();
  current.events.push({ input: label + (err ? ` [Guidepup error: ${err}]` : ""), at: eastern(), spoken: log.slice(before) });
  return log.slice(before).join(" | ");
}

// Close only the test tabs this script opened before, so the page starts fresh.
sh(`osascript -e 'tell application "Safari" to close (every tab of every window whose URL contains "tech-helps-application")'`);
try {
  await voiceOver.start();
  k = voiceOver.keyboardCommands;
  step(0, "Setup: open the page in a new Safari window with VoiceOver already running", "");
  await capture("(open page, wait 6s, no input)", async () => {
    sh(`osascript -e 'tell application "Safari" to make new document with properties {URL:"${URL}"}' -e 'tell application "Safari" to activate'`);
    await macOSActivate("Safari");
    await wait(6000);
  });

  step(1, "Load the page; press Tab once", 'Hear "Skip to main content, link"');
  await capture("Command + R (refresh, wait 5s)", async () => { await voiceOver.press("Command+R"); await wait(5000); });
  await capture("Option + Tab (Safari's Tab skips links by default)", () => voiceOver.press("Option+Tab"));

  step(2, "Return on skip link, then VO + Right Arrow", 'Hear heading "Apply for Tech Helps"');
  await capture("Return", () => voiceOver.press("Enter"));
  for (let i = 0; i < 3; i++) await capture("VO + Right Arrow", () => voiceOver.next());

  step(3, "VO + U, choose Headings", "Headings listed in sensible order");
  let said = await capture("VO + U", () => voiceOver.perform(k.openWebItemRotor));
  for (let list = 0; list < 5; list++) {
    if (/heading|^On item \d:/i.test(said)) {
      for (let i = 0; i < 9; i++) await capture("Down Arrow (next item in this rotor list)", () => voiceOver.press("ArrowDown"));
      break;
    }
    said = await capture("Right Arrow (next rotor list)", () => voiceOver.press("ArrowRight"));
  }
  await capture("Escape (close rotor)", () => voiceOver.press("Escape"));

  step("3b", "Cross-check: VO + Command + H (next heading) from top of page", "Heading order");
  await capture("VO + Home (top of page)", () => voiceOver.press("Control+Option+Home"));
  for (let i = 0; i < 9; i++) await capture("VO + Command + H", () => voiceOver.press("Control+Option+Command+H"));

  step(4, "Reload the page (fresh, nothing filled), then Tab to the first text field", 'Hear field label and "required"');
  await capture("Command + R (reload, wait 5s)", async () => { await voiceOver.press("Command+R"); await wait(5000); });
  said = "";
  for (let i = 0; i < 8 && !/first name/i.test(said); i++) said = await capture("Tab", () => voiceOver.press("Tab"));

  step(5, "Keep tabbing through radio-button questions", "Each group's question read with first choice");
  said = "";
  for (let i = 0; i < 40 && !/submit/i.test(said); i++) said = await capture("Tab", () => voiceOver.press("Tab"));

  step(6, "On Submit (nothing filled), press Return", 'Focus jumps to "There is a problem with your application"');
  await capture("Return", () => voiceOver.press("Enter"));
  await capture("(wait 2s, no input)", () => wait(2000));

  step(7, "VO + Right Arrow through error list", "Each error read as a link naming the field");
  for (let i = 0; i < 6; i++) await capture("VO + Right Arrow", () => voiceOver.next());

  step(8, "Return on first error link", "Focus moves to field; error message read");
  said = "";
  for (let i = 0; i < 8 && !/first name/i.test(said); i++) said = await capture("VO + Left Arrow (back to first error link)", () => voiceOver.previous());
  await capture("Return on link", () => voiceOver.press("Enter"));
  await capture("(wait 2s, no input)", () => wait(2000));
  await capture("VO + Right Arrow", () => voiceOver.next());
  await capture("VO + Right Arrow", () => voiceOver.next());
} catch (e) {
  steps.push({ n: "ERROR", action: String((e && e.stack) || e), check: "", events: [] });
} finally {
  env.fullLog = await voiceOver.spokenPhraseLog().catch(() => []);
  await voiceOver.stop().catch(() => {});
  env.finishedEastern = eastern();
}

writeFileSync(`${OUT}/voiceover-${SITE}-log.json`, JSON.stringify({ env, steps }, null, 2));
let md = `# VoiceOver run: Tech Helps application (automated with Guidepup)\n\nPage: ${URL}\n\n`;
md += `- macOS: ${env.macOS}\n- Safari: ${env.safari}\n- VoiceOver: ${env.voiceOver}\n- Guidepup: ${env.guidepup}\n- Started: ${env.startedEastern}\n- Finished: ${env.finishedEastern}\n\n`;
md += `Phrases below are VoiceOver's spoken output exactly as logged by Guidepup, separated by " | ". Pass/fail is left for a human to mark against each check.\n\n`;
for (const s of steps) {
  md += `## Step ${s.n}: ${s.action}\n\nCheck: ${s.check}\n\n`;
  for (const e of s.events) md += `- **${e.input}** (${e.at}): ${e.spoken.length ? e.spoken.map((p) => `"${p}"`).join(" | ") : "_(nothing spoken)_"}\n`;
  md += "\n";
}
writeFileSync(`${OUT}/voiceover-${SITE}-log.md`, md);
console.log(md);
