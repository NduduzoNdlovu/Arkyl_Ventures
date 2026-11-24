# Arkyl Ventures V5 — Interior Hero Patch

## Scope

This patch introduces the V5 interior-page hero system described in the supplied brief. It does not redesign or modify the homepage hero section.

### Included changes
- Replaces the generic interior-page hero panel with a reusable, configurable `PageHero` component.
- Adds three hero layouts: split visual, editorial and compact listing.
- Adds contextual breadcrumbs to service details, service categories and shop categories.
- Adds eight original SVG visual assets using the existing dark-teal and mint identity.
- Adds responsive layouts and reduced-motion handling.
- Keeps the existing Next.js, React, Motion and Lucide dependencies. No package changes are required.

### Page direction
- Technology & IT: split visual / technology composition.
- Business Services: split visual / business composition.
- About and Contact: editorial layouts.
- Portfolio, Services Directory and Shop: compact listing layouts.
- Service details: contextual split visuals, including web/software-specific artwork when the service slug indicates it.
- Service and shop categories: compact listing layouts with breadcrumbs.
- Privacy and Terms: editorial layouts.

## Apply the patch

1. Make a backup or commit your current project before applying the patch.
2. Extract the patch file into a location outside your project folder.
3. Open a terminal in the Arkyl Ventures project root (the folder containing `package.json`).
4. Check that the patch applies cleanly:

   ```bash
   git apply --check /path/to/Arkyl-V5-Interior-Heroes.patch
   ```

5. Apply it:

   ```bash
   git apply /path/to/Arkyl-V5-Interior-Heroes.patch
   ```

   If your project is not a Git working tree, use the standard `patch` utility instead:

   ```bash
   patch -p1 < /path/to/Arkyl-V5-Interior-Heroes.patch
   ```

6. Install dependencies only if they are not already installed:

   ```bash
   npm install
   ```

7. Run the production build:

   ```bash
   npm run build
   ```

8. Run the site and review the affected pages on desktop, tablet and mobile.

## Assets

The eight `v5-*.svg` files are added under `public/images/` by the patch. The separate assets ZIP contains the same SVG files for convenient inspection or reuse. Do not rename them unless you also update `visualAssets` in `src/components/site/page-hero.tsx`.

## Validation performed for this delivery

- Patch dry-run against the supplied V4 archive: passed.
- TypeScript/TSX syntax transpilation: 44 files, zero syntax diagnostics.
- Global CSS parsed successfully.
- All eight SVG files parsed as valid XML.

A full Next.js production build was not run because the supplied archive intentionally excludes `node_modules` and `.next`. Run `npm run build` after applying the patch in your local project.

## Important

The patch does not include `.env`, `node_modules`, `.next`, database data, or generated build output. Keep your local environment files and database untouched. The homepage (`src/app/(site)/page.tsx`) is not modified.
