import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { Project } from "ts-morph";
import { SkeletonCacheDB } from "../cache";
import generateTarget from "../generate-target";
import { transformInput } from "../transform";
import { toPascalCase } from "../utils/to-pascal-case";
import fileExists from "../init/is-file-exists";
import type { Config } from "../init/preferences";
import { log, SkeletonPayloadInputSchema } from "../shared";

export function createApp(config: Config, db: SkeletonCacheDB) {
  const app = new Hono();

  app.use(
    "*",
    cors({
      origin: "*",
      allowMethods: ["GET", "POST", "OPTIONS"],
      allowHeaders: ["Content-Type", "Authorization"],
    }),
  );

  app.get("/health", (c) => {
    return c.json({
      ok: true,
      config: config.configJson(),
    });
  });

  app.post("/skeletons", async (c) => {
    const body = await c.req.json();

    const result = SkeletonPayloadInputSchema.parse(body);

    const project = new Project();
    const entries = Object.entries(result).map(async ([key, value]) => {
      const componentName = toPascalCase(value.component);
      const transformedHtml = transformInput(value.html);
      const cached = db.get(key);
      const filePath = `${config.getSkeletonPath()}/${componentName}.${config.getExt()}`;
      const shouldSkip = cached && cached.html === transformedHtml && (await fileExists(filePath));

      if (shouldSkip) {
        return;
      }

      generateTarget({
        project,
        filePath,
        componentName,
        body: transformedHtml,
      });

      await db.set(key, {
        component: value.component,
        html: transformedHtml,
      });
    });
    await Promise.all(entries);
    await config.registry({ type: "add", components: db.getComponentNames() });
    await project.save();

    return c.json({
      success: true,
    });
  });

  return app;
}

export async function serveCommand(config: Config, port: number) {
  const db = await SkeletonCacheDB.create(config);
  const app = createApp(config, db);

  serve(
    {
      fetch: app.fetch,
      port,
    },
    (info) => {
      log.info(`Server running at http://localhost:${info.port}`);
    },
  );
}
