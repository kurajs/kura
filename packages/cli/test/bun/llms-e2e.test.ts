// Exercise the generated config and routes together, including June's special /index.md alias.
import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const cli = path.resolve(import.meta.dir, "../..");
const origin = "https://docs.example";

for (const [config, home, nested] of [
  ['{ basePath: "" }', "/index.md", "/api-reference/webhooks.md"],
  ['{ basePath: "/guide" }', "/guide.md", "/guide/api-reference/webhooks.md"],
  ["{}", "/docs.md", "/docs/api-reference/webhooks.md"],
] as const) {
  test(`kura build: fetch every llms.txt doc with ${config}`, async () => {
    const dir = fs.mkdtempSync(path.join(cli, "smoke-llms-"));
    try {
      // Use the same core and server as the June bin under Bun's isolated linker.
      const june = fs.realpathSync(path.join(cli, "node_modules/@junejs/cli"));
      fs.mkdirSync(path.join(dir, "node_modules/workers-og"), { recursive: true });
      fs.symlinkSync(path.dirname(june), path.join(dir, "node_modules/@junejs"), "junction");
      // The worker imports this optional renderer even though we never request an OG image.
      fs.writeFileSync(path.join(dir, "node_modules/workers-og/index.js"), "export class ImageResponse {}");
      fs.mkdirSync(path.join(dir, "app"));
      fs.mkdirSync(path.join(dir, "content/docs/api-reference"), { recursive: true });
      fs.writeFileSync(path.join(dir, "kura.config.ts"), `export default ${config};`);
      fs.writeFileSync(path.join(dir, "content/docs/index.md"), "---\ntitle: Home\n---\n# Home\n");
      fs.writeFileSync(path.join(dir, "content/docs/api-reference/webhooks.md"), "---\ntitle: Webhooks\n---\n# Webhooks\n");

      const build = spawnSync(process.execPath, [path.join(cli, "src/cli.ts"), "build", "--no-embed"], {
        cwd: dir, encoding: "utf8",
      });
      expect(build.status, build.stderr + build.stdout).toBe(0);
      const { default: worker } = await import(pathToFileURL(path.join(dir, "dist/worker.js")).href);
      const get = (url: string): Promise<Response> => worker.fetch(new Request(new URL(url, origin)), {});
      const index = await get("/llms.txt");
      expect(index.status).toBe(200);
      const links = [...(await index.text()).matchAll(/^- \[([^\]]+)\]\(([^)]+\.md)\)/gm)];
      expect(links.map(([, , url]) => new URL(url, origin).href).sort()).toEqual([origin + home, origin + nested].sort());
      for (const [, title, url] of links) {
        const page = await get(url);
        expect(page.status, url).toBe(200);
        expect(page.headers.get("content-type")).toMatch(/^text\/markdown\b/);
        expect(await page.text()).toContain(`# ${title}`);
      }
      const html = await (await get("/")).text();
      expect(html).toContain(`data-copy-md="${home}"`);
      expect(html).toContain(`href="${home}"`);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }, 30_000);
}
