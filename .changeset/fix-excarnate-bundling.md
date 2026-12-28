---
"skullmaster": patch
"@skullmaster/excarnate": patch
---

Fix `skullmaster` failing with `Cannot find package '@skullmaster/excarnate'` by building `@skullmaster/excarnate` before bundling it into the server publish, and include the built `dist` output in the published `@skullmaster/excarnate` package.
