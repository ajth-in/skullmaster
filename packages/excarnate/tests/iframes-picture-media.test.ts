import { expect, test } from "vitest";
import { transform } from "./utils";

test("transforms iframes into inert placeholders", () => {
  const output = transform(
    `<div><iframe src="https://example.com/embed" width="560" height="315"></iframe></div>`,
  );

  expect(output).toContain('data-iframe-src="https://example.com/embed"');
  expect(output).toContain('data-skeleton-type="iframe"');
  expect(output).toContain('width="560"');
  expect(output).toContain('height="315"');
  expect(output).not.toContain("<iframe");
  expect(output).not.toMatch(/\ssrc="https:\/\/example\.com\/embed"/);
  expect(output).toContain('aria-hidden="true"');
});

test("transforms a root iframe without throwing", () => {
  const output = transform(`<iframe src="https://example.com/embed"></iframe>`);

  expect(output).toContain('data-skeleton-type="iframe"');
  expect(output).toContain('className="empty-set__skeleton"');
  expect(output).not.toContain("<iframe");
});

test("preserves picture wrapper and transforms its inner image", () => {
  const output = transform(
    `<picture class="hero"><source srcset="hero.webp" type="image/webp" /><img src="hero.jpg" alt="Hero" width="320" height="180" /></picture>`,
  );

  expect(output).toContain("<picture");
  expect(output).toContain('className="hero empty-set__skeleton"');
  expect(output).toContain('data-image-skeleton="true"');
  expect(output).toContain('alt=""');
  expect(output).toContain('src="data:image/svg+xml');
  expect(output).not.toContain("<source");
  expect(output).not.toContain("hero.jpg");
  expect(output).not.toContain("hero.webp");
});

test("preserves video and audio as inert placeholders and removes media children", () => {
  const output = transform(
    `<div><video src="clip.mp4" width="320" height="180"><source src="clip.webm" type="video/webm" /><track kind="captions" /></video><audio src="sound.mp3"></audio></div>`,
  );

  expect(output).toContain("<video");
  expect(output).toContain("<audio");
  expect(output).toContain('width="320"');
  expect(output).toContain('height="180"');
  expect(output).toContain('data-skeleton-interactive="true"');
  expect(output).toContain('aria-hidden="true"');
  expect(output).not.toContain("<source");
  expect(output).not.toContain("<track");
  expect(output).not.toContain("clip.webm");
  expect(output).not.toContain("sound.mp3");
});
