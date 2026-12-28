import { isJSXIdentifier } from "@babel/types";
import type { Rule } from "../types";

const MEDIA_ATTRIBUTES_TO_REMOVE = new Set(["src", "srcSet", "poster", "preload", "autoplay"]);

export const transformMedia: Rule = {
  id: "transform-media",

  match: (ctx) => {
    if (ctx.element.nodeType !== 1) return false;

    const tagName = (ctx.element as HTMLElement).tagName.toLowerCase();

    return tagName === "video" || tagName === "audio";
  },

  transform: (ctx) => {
    if (!ctx.target) return ctx;

    const attributes = (ctx.target.attributes ?? []).filter((attribute) => {
      const name = isJSXIdentifier(attribute.name) ? attribute.name.name : undefined;

      return !MEDIA_ATTRIBUTES_TO_REMOVE.has(name ?? "");
    });

    return {
      ...ctx,
      target: { ...ctx.target, attributes },
    };
  },
};
