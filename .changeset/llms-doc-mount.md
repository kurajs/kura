---
"@kurajs/docs": patch
"@kurajs/cli": patch
---

Fix the Markdown links in the fallback `/llms.txt` list (#100). Links now respect the docs mount and any static deployment subpath. The index links to `/index.md` at the site root, `/guide.md` under `/guide`, and `/docs.md` at the default mount. Copy Markdown and links between Markdown pages use the same URLs. The HTML index uses the mount itself so June can prerender it.

Recognize the route `llms` export in stable June 0.2 releases. Generated sites use June's sectioned list once and can build from a clean checkout without importing `app/_content.ts` before June generates it. Older June releases retain the fallback list.
