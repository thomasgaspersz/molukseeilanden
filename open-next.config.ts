import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// De site is volledig vooraf gerenderd (SSG). De read-only static-assets-cache serveert die pagina's
// direct uit de Workers-assets. Voor ISR/revalidatie later: overstappen op de R2-cache (zie docs/08).
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
