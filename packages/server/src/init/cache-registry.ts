import { readFile, writeFile } from "node:fs/promises";
import z from "zod";
import fileExists from "./is-file-exists";
import { compressHtml } from "../cache/html-codec";
import { fnv1a } from "../utils/fnv1a";
import { SkeletonCacheEntrySchema } from "../shared";

export type CacheOperation =
  | { type: "replace"; cacheEntry: z.infer<typeof SkeletonCacheEntrySchema> }
  | { type: "delete"; componentName: string }
  | {
      type: "update";
      componentName: string;
      payload: z.infer<typeof SkeletonCacheEntrySchema>[string];
    };

export async function updateCacheRegistry(operation: CacheOperation, outDir: string) {
  const cacheFilePath = outDir;
  let cacheEntries: z.infer<typeof SkeletonCacheEntrySchema> = {};
  if (!(await fileExists(cacheFilePath))) {
    await writeFile(cacheFilePath, JSON.stringify({}), "utf8");
  } else {
    cacheEntries = SkeletonCacheEntrySchema.parse(
      JSON.parse(await readFile(cacheFilePath, "utf8")),
    );
  }
  switch (operation.type) {
    case "replace": {
      const compressedEntries = Object.fromEntries(
        Object.entries(operation.cacheEntry).map(([key, entry]) => [
          key,
          { ...entry, html: compressHtml(entry.html) },
        ]),
      );
      await writeFile(cacheFilePath, JSON.stringify(compressedEntries), "utf8");
      break;
    }
    case "delete":
      delete cacheEntries[operation.componentName];
      await writeFile(cacheFilePath, JSON.stringify(cacheEntries), "utf8");
      break;
    case "update":
      cacheEntries[operation.componentName] = {
        ...operation.payload,
        html: compressHtml(operation.payload.html),
        hash: fnv1a(operation.payload.html).toString(),
      };
      await writeFile(cacheFilePath, JSON.stringify(cacheEntries), "utf8");
  }
}
