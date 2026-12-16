// App version for the client bundle. The value is injected at build time by
// scripts/build.ts from package.json (the single source — ULT-001). There is
// deliberately NO fallback string here: an unbuilt or misconfigured bundle
// must fail visibly rather than display a stale version.
export const APP_VERSION: string = __RF_APP_VERSION__;