import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import fileExists from "./is-file-exists";
import { generateInitialRegistry } from "./registry";
import { getExtension } from "./registry/extension";
import { generateRegistry, type RegistryOperation } from "./registry/operations";
import { updateCacheRegistry, type CacheOperation } from "./cache-registry";
import ensureGitignoreEntry from "./ensure-gitignore";
import defaultBone from "./default-bone";
import { log } from "../shared";
import type { Preferences } from "./collect-preferences";

export class Config {
  outDir: string;
  projectType: Preferences["project"];

  constructor(outDir: string, projectType: Preferences["project"]) {
    this.outDir = outDir;
    this.projectType = projectType;
  }
  async initialize(forceReset?: boolean) {
    log.info("Initializing project structure...");
    if (!(await fileExists(this.outDir))) {
      mkdirSync(this.outDir, { recursive: true });
      log.success(`Created output directory: ${this.outDir}`);
    } else {
      log.gray(`Output directory exists: ${this.outDir}`);
    }
    const skeletonsDirectoryPath = this.getSkeletonPath();
    if (!(await fileExists(skeletonsDirectoryPath))) {
      mkdirSync(skeletonsDirectoryPath, { recursive: true });
      log.success(`Created skeletons directory: ${skeletonsDirectoryPath}`);
    } else if (forceReset) {
      for (const file of readdirSync(skeletonsDirectoryPath)) {
        rmSync(`${skeletonsDirectoryPath}/${file}`, { recursive: true });
      }
      log.success(`Cleared skeletons directory: ${skeletonsDirectoryPath}`);
    } else {
      log.gray(`Skeletons directory exists: ${skeletonsDirectoryPath}`);
    }
    await ensureGitignoreEntry(skeletonsDirectoryPath);
    const registryFilePath = this.getRegistryPath();
    if (forceReset || !(await fileExists(registryFilePath))) {
      await generateInitialRegistry(this.outDir, this.projectType);
      log.success(`Created registry: ${registryFilePath}`);
    } else {
      log.gray(`Registry exists: ${registryFilePath}`);
    }
    const cachePath = this.getCachePath();
    if (forceReset || !(await fileExists(cachePath))) {
      writeFileSync(cachePath, JSON.stringify({}), "utf8");
      log.success(`Created cache: ${cachePath}`);
    } else {
      log.gray(`Cache exists: ${cachePath}`);
    }
    const defaultBonePath = this.getDefSkeletonPath();
    if (forceReset || !(await fileExists(defaultBonePath))) {
      await defaultBone(defaultBonePath, this.projectType);
      log.success(`Created default bone: ${defaultBonePath}`);
    } else {
      log.gray(`Default bone exists: ${defaultBonePath}`);
    }
    log.success("Initialization complete");
  }
  async cache(op: CacheOperation) {
    return await updateCacheRegistry(op, this.getCachePath());
  }
  async registry(op: RegistryOperation) {
    return generateRegistry(op, this.projectType, this.getRegistryPath());
  }
  getCachePath() {
    return `${this.outDir}/cache.json`;
  }
  getSkeletonPath() {
    return `${this.outDir}/skeletons`;
  }
  getDefSkeletonPath() {
    return `${this.outDir}/DefaultBone.${this.getExt()}`;
  }
  getExt() {
    return getExtension(this.projectType);
  }
  getRegistryPath() {
    return `${this.outDir}/registry.${this.getExt()}`;
  }
  configJson() {
    return { projectType: this.projectType, outDir: this.outDir };
  }
}
