---
"@skullmaster/excarnate": patch
"skullmaster": patch
---

Preserve iframes, picture elements, video, and audio in generated skeletons instead of dropping them. Iframes become inert placeholders, picture keeps its wrapper with a skeletonized inner image, and media elements stay in place without loading their source media.
