import { Project } from "ts-morph";
import { SkeletonCacheDB } from "../cache";
import generateTarget from "../generate-target";
import type { Config } from "../init/preferences";
import { log } from "../shared";
import { toPascalCase } from "../utils/to-pascal-case";

export async function generateCommand(config: Config) {
  const db = await SkeletonCacheDB.create(config);
  const skeletons = new Map(
    db.getEntries().map(([, entry]) => [toPascalCase(entry.component), entry]),
  );

  if (skeletons.size === 0) {
    log.info("No skeletons found in cache");
    return;
  }

  const project = new Project();

  for (const [componentName, entry] of skeletons) {
    generateTarget({
      project,
      filePath: `${config.getSkeletonPath()}/${componentName}.${config.getExt()}`,
      componentName,
      body: entry.html,
    });
  }

  await project.save();
  await config.registry({ type: "add", components: db.getComponentNames() });
  log.success(`Generated ${skeletons.size} skeleton(s) from cache`);
}
