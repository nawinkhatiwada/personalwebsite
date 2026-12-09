// Post-build: remove placeholder routes that exist only because static export
// needs at least one param for /writing/[slug] when there are no posts yet.
import { rm } from "node:fs/promises";

await rm(new URL("../out/writing/__placeholder__", import.meta.url), { recursive: true, force: true });
console.log("✓ Cleaned placeholder routes from ./out");
