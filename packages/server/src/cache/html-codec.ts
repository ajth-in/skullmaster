import { deflateRawSync, inflateRawSync } from "node:zlib";

const COMPRESSION_PREFIX = "deflate:";

export function compressHtml(html: string): string {
  const compressed = deflateRawSync(Buffer.from(html, "utf8"), { level: 9 }).toString("base64url");

  return `${COMPRESSION_PREFIX}${compressed}`;
}

export function decompressHtml(value: string): string {
  if (!value.startsWith(COMPRESSION_PREFIX)) {
    return value;
  }

  const compressed = value.slice(COMPRESSION_PREFIX.length);

  return inflateRawSync(Buffer.from(compressed, "base64url")).toString("utf8");
}
