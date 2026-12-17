import { readFile } from "node:fs/promises";
import type { Config } from "../init/preferences";
import type { CacheOperation } from "../init/cache-registry";
import { type SkeletonCacheEntry, SkeletonCacheEntrySchema } from "../shared";
import { decompressHtml } from "./html-codec";

export class SkeletonCacheDB {
  private data: SkeletonCacheEntry = {};
  private writeQueue: Promise<unknown> = Promise.resolve();
  config: Config;
  private constructor(config: Config) {
    this.config = config;
  }

  static async create(config: Config) {
    const db = new SkeletonCacheDB(config);

    await db.load();

    return db;
  }

  private async load() {
    try {
      const file = await readFile(this.config.getCachePath(), "utf8");

      const parsed = JSON.parse(file);
      const entries = SkeletonCacheEntrySchema.parse(parsed);

      this.data = Object.fromEntries(
        Object.entries(entries).map(([key, entry]) => [
          key,
          { ...entry, html: decompressHtml(entry.html) },
        ]),
      );
    } catch {
      this.data = {};

      await this.config.cache({ type: "replace", cacheEntry: {} });
    }
  }

  get(key: string) {
    return this.data[key];
  }
  getEntries() {
    return Object.entries(this.data);
  }
  getComponentNames(): string[] {
    return [...new Set(Object.values(this.data).map((entry) => entry.component))];
  }

  async set(key: string, value: SkeletonCacheEntry[string]) {
    this.data[key] = value;
    const operation: CacheOperation = {
      type: "update",
      componentName: key,
      payload: value,
    };
    const write = this.writeQueue.then(() => this.config.cache(operation));
    this.writeQueue = write.catch(() => {});
    await write;
  }
}
