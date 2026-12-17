import { readFile, writeFile } from "node:fs/promises";
import { relative, resolve, sep } from "node:path";
import fileExists from "./is-file-exists";
import { log } from "../shared";

function normalizeEntry(entry: string) {
  return entry.trim().replace(/^\.\//, "").replace(/^\/+/, "").replace(/\/+$/, "");
}

export default async function ensureGitignoreEntry(targetPath: string) {
  const entry = normalizeEntry(relative(process.cwd(), resolve(targetPath)).split(sep).join("/"));

  if (!entry || entry.startsWith("..")) {
    return;
  }

  const gitignorePath = ".gitignore";
  const exists = await fileExists(gitignorePath);
  const content = exists ? await readFile(gitignorePath, "utf8") : "";

  const alreadyIgnored = content.split(/\r?\n/).some((line) => normalizeEntry(line) === entry);

  if (alreadyIgnored) {
    log.gray(`Already ignored in .gitignore: ${entry}`);
    return;
  }

  const separator = content.length > 0 && !content.endsWith("\n") ? "\n" : "";
  await writeFile(gitignorePath, `${content}${separator}${entry}\n`, "utf8");
  log.success(`Added to .gitignore: ${entry}`);
}
