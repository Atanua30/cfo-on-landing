import { cp, mkdir, rm, writeFile } from "node:fs/promises";

const outputRoot = new URL("../pages-dist/", import.meta.url);
const clientRoot = new URL("../dist/client/", import.meta.url);
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("export", `${Date.now()}`);

const basePath = (process.env.PAGES_BASE_PATH ?? "/cfo-on-landing/")
  .replace(/^\/?/, "/")
  .replace(/\/?$/, "/");
const publicUrl = new URL(basePath, "https://atanua30.github.io");
const renderUrl = new URL("/", publicUrl.origin);

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(clientRoot, outputRoot, { recursive: true });

const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request(renderUrl, {
    headers: {
      accept: "text/html",
      host: publicUrl.host,
      "x-forwarded-host": publicUrl.host,
      "x-forwarded-proto": "https",
    },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with HTTP ${response.status}`);
}

const html = await response.text();
await Promise.all([
  writeFile(new URL("index.html", outputRoot), html, "utf8"),
  writeFile(new URL("404.html", outputRoot), html, "utf8"),
  writeFile(new URL(".nojekyll", outputRoot), "", "utf8"),
]);

console.log(`GitHub Pages export ready: ${publicUrl.href}`);
