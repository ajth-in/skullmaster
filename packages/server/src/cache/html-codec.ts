import {
  brotliCompressSync,
  brotliDecompressSync,
  constants as zlibConstants,
  inflateRawSync,
} from "node:zlib";

const COMPRESSION_PREFIX = "br:";
const LEGACY_DEFLATE_PREFIX = "deflate:";

export function compressHtml(html: string): string {
  const compressed = brotliCompressSync(Buffer.from(html, "utf8"), {
    params: {
      [zlibConstants.BROTLI_PARAM_QUALITY]: 11,
    },
  }).toString("base64url");

  return `${COMPRESSION_PREFIX}${compressed}`;
}

export function decompressHtml(value: string): string {
  if (value.startsWith(COMPRESSION_PREFIX)) {
    const compressed = value.slice(COMPRESSION_PREFIX.length);

    return brotliDecompressSync(Buffer.from(compressed, "base64url")).toString("utf8");
  }

  if (value.startsWith(LEGACY_DEFLATE_PREFIX)) {
    const compressed = value.slice(LEGACY_DEFLATE_PREFIX.length);

    return inflateRawSync(Buffer.from(compressed, "base64url")).toString("utf8");
  }

  return value;
}
