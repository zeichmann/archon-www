// Node.js 22.19+. See README.md for the two independent measurement modes.
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const origin = "https://zeichmann.github.io/archon-www/";
const pages = {
  home: "", wiki: "wiki.html", duel: "twarza-w-twarz.html",
  enhome: "en/", enwiki: "en/wiki.html", enduel: "en/face-to-face.html",
};
const categories = ["performance", "accessibility", "best-practices", "seo"];
const { values } = parseArgs({ options: {
  "compare-home": { type: "boolean" }, "compare-duel": { type: "boolean" },
  check: { type: "boolean" }, lighthouse: { type: "boolean" }, mobile: { type: "boolean" },
} });

const comparison = values["compare-duel"] ? "duel" : values["compare-home"] ? "home" : null;

async function checkPages() {
  const available = [];
  for (const [id, path] of Object.entries(pages)) {
    if (comparison && id !== comparison && id !== "en" + comparison) continue;
    const url = origin + path;
    try {
      const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000) });
      if (response.status !== 200) throw Error(`HTTP ${response.status}`);
      if (!response.headers.get("content-type")?.startsWith("text/html")) throw Error("expected HTML");
      const html = await response.text();
      const canonical = html.match(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)/i)?.[1];
      if (canonical !== url) throw Error(`canonical: ${canonical ?? "missing"}`);
      available.push({ id, url });
      console.log("Site HTTP 200", url);
    } catch (error) {
      console.error("Site check failed", url, error.cause?.code ?? error.message);
      process.exitCode = 1;
    }
  }
  return available;
}

class AccessError extends Error {}

async function pageSpeed(url, strategy) {
  const api = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  api.searchParams.set("url", url);
  api.searchParams.set("strategy", strategy);
  for (const name of categories) api.searchParams.append("category", name);

  let response;
  try {
    response = await fetch(api, {
      headers: { "X-Goog-Api-Key": process.env.PAGESPEED_API_KEY.trim() },
      redirect: "error", signal: AbortSignal.timeout(150000),
    });
  } catch (error) {
    // A header validation error can include the key in its message.
    throw Error(`Google API request failed (${error.cause?.code ?? error.name})`);
  }
  const result = await response.json().catch(() => null);
  const info = result?.error?.details?.find(d => d.reason);
  const reason = info?.reason ?? result?.error?.status ?? "";
  if ([401, 403, 429].includes(response.status) || reason === "API_KEY_INVALID") {
    const limit = info?.metadata?.quota_limit_value;
    const quota = limit == null ? "" : ` (quota limit: ${limit})`;
    throw new AccessError(`Google API HTTP ${response.status} ${reason}${quota}. Check the key and quota. Stopping further queries.`);
  }
  if (!response.ok) throw Error(`Google API HTTP ${response.status} ${reason}`);
  return result?.lighthouseResult;
}

async function startLighthouse() {
  const { default: lighthouse } = await import("lighthouse");
  const { default: desktop } = await import("lighthouse/core/config/desktop-config.js");
  const { launch } = await import("chrome-launcher");
  const chrome = await launch({ chromeFlags: ["--headless=new", "--disable-extensions", "--no-first-run"] });
  return {
    close: () => chrome.kill(),
    measure: async (url, strategy) => {
      const flags = { port: chrome.port, onlyCategories: categories, logLevel: "error", output: "json" };
      return (await lighthouse(url, flags, strategy === "desktop" ? desktop : undefined))?.lhr;
    },
  };
}

async function audit(engine, source, output, { id, url }, mode, prefix = "") {
  const report = await engine.measure(url, mode);
  if (report?.runtimeError) throw Error(report.runtimeError.code);
  const settings = report?.configSettings;
  const device = settings?.formFactor ?? settings?.emulatedFormFactor;
  if (report?.finalUrl !== url || device !== mode) {
    throw Error("Missing report, unexpected URL or device");
  }
  const scores = categories.map(key => report.categories?.[key]?.score);
  if (!scores.every(Number.isFinite)) throw Error("Incomplete scores");
  const lcp = report.audits["largest-contentful-paint"]?.numericValue;
  const tbt = report.audits["total-blocking-time"]?.numericValue;
  await writeFile(join(output, `${prefix}${id}-${mode}.json`), JSON.stringify(report));
  console.log(source, mode, id, scores.map(v => Math.round(v * 100)).join("/"),
    Number.isFinite(lcp) ? `LCP ${Math.round(lcp)} ms` : "LCP unavailable",
    Number.isFinite(tbt) ? `TBT ${Math.round(tbt)} ms` : "TBT unavailable");
  return { id, score: Math.round(scores[0] * 100), lcp, tbt };
}

// In two independent Chrome sessions each language occupies every slot
// exactly once, including the first load after browser startup.
async function compareLanguages(targets, output) {
  if (targets.length !== 2) throw Error("Both language versions must pass the site check.");
  const [pl, en] = targets;
  const results = [];
  for (const order of [[en, pl, pl, en], [pl, en, en, pl]]) {
    const engine = await startLighthouse();
    try {
      for (const page of order) {
        const prefix = `${results.length + 1}-`;
        const result = await audit(engine, "lighthouse", output, page, "mobile", prefix);
        if (!Number.isFinite(result.lcp) || !Number.isFinite(result.tbt)) throw Error("Missing timing data");
        results.push(result);
      }
    } finally {
      await engine.close();
    }
  }
  for (const { id } of targets) {
    const samples = results.filter(r => r.id === id);
    const median = key => {
      const [, low, high] = samples.map(r => r[key]).sort((a, b) => a - b);
      return (low + high) / 2;
    };
    console.log("Mobile median", id, median("score"),
      `LCP ${Math.round(median("lcp"))} ms`, `TBT ${Math.round(median("tbt"))} ms`);
  }
}

async function run() {
  if (values["compare-home"] && values["compare-duel"]) throw Error("Choose one page to compare.");
  if (comparison && !values.lighthouse) {
    throw Error(`Use --lighthouse --compare-${comparison} for a local PL/EN mobile comparison.`);
  }
  const targets = await checkPages();
  if (values.check || !targets.length) return;
  if (!values.lighthouse && !process.env.PAGESPEED_API_KEY?.trim()) {
    throw Error("PageSpeed Insights needs PAGESPEED_API_KEY for this project. For a separate local audit use --lighthouse.");
  }
  const source = values.lighthouse ? "lighthouse" : "pagespeed";
  const output = await mkdtemp(join(tmpdir(), `archon-${source}-`));
  console.log(`Reports (${source}): ${output}`);
  if (comparison) return compareLanguages(targets, output);
  const engine = values.lighthouse ? await startLighthouse() : { measure: pageSpeed };
  try {
    for (const mode of values.mobile ? ["mobile"] : ["mobile", "desktop"]) {
      for (const page of targets) {
        try {
          await audit(engine, source, output, page, mode);
        } catch (error) {
          if (error instanceof AccessError) throw error;
          console.error(source, mode, page.url, error.cause?.code ?? error.message);
          process.exitCode = 1;
        }
      }
    }
  } finally {
    await engine.close?.();
  }
}

run().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
