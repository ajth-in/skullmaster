import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { SkeletonCacheDB } from "../cache";
import { Config } from "../init/preferences";
import { generateInitialRegistry } from "../init/registry";
import { createApp } from "./serve";

describe("POST /skeletons", () => {
  let outDir: string;

  beforeEach(async () => {
    outDir = await mkdtemp(join(tmpdir(), "skullmaster-server-"));
    await mkdir(join(outDir, "skeletons"), { recursive: true });
    await generateInitialRegistry(outDir, "react-js");
  });

  afterEach(async () => {
    await rm(outDir, { recursive: true, force: true });
  });

  it("responds with { success: true } after generating a skeleton", async () => {
    const config = new Config(outDir, "react-js");
    const db = await SkeletonCacheDB.create(config);
    const app = createApp(config, db);

    const response = await app.request("/skeletons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Hero: {
          component: "Hero",
          html: '<section class="hero"><h1>Hello</h1></section>',
        },
      }),
    });

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({ success: true });
  });
});
