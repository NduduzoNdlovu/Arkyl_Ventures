# Arkyl Ventures V5.1 — Interactive Service Mind Maps

## What this patch changes

- Adds a reusable radial service mind map to the existing V5 interior `PageHero` system.
- Uses the mind map on Technology & IT, Business Services, the Services Directory, service-category pages, and individual service pages.
- Keeps the existing V5 editorial treatment for About, Contact, Privacy and Terms, and keeps the existing listing visuals for Portfolio and Shop.
- Places the main heading/brand at the centre and rotates the outer service nodes continuously at a deliberately slow pace.
- Shows a connected secondary service branch when a primary node is hovered or keyboard-focused. Both primary nodes and child services are links.
- Groups repair offerings under one Repairs node; individual repair types are shown only in its expanded branch.
- Includes responsive sizing and reduced-motion support. Hover/focus pauses the outer rotation to make selecting links easier.
- Does not change the database schema, Prisma migrations, authentication, admin workflows, homepage hero, or package dependencies.

## Apply

From the Arkyl Ventures project root (the directory containing `package.json`):

```bash
git apply --check --ignore-space-change patches/Arkyl-V5.1-Service-Mindmaps.patch
git apply --ignore-space-change patches/Arkyl-V5.1-Service-Mindmaps.patch
```

If the patch is stored outside the project, replace the path accordingly.

## Verify

```bash
npm run build
npm run dev
```

Review these routes:

- `/technology-it`
- `/business-services`
- `/services`
- `/services/category/technology-it`
- `/services/category/business-services`
- `/services/computer-repairs`

Check that the Repairs node expands on hover/focus and that each child opens its corresponding service URL. Check mobile layout and keyboard navigation too.

## Important implementation note

The map's labels and destination slugs are an illustrative navigation layer based on the service routes currently present in the supplied V5 project. The actual service catalogue remains database-driven; if an administrator creates a new service or changes a slug, the mind-map navigation data will need to be connected to the live published category/service records in a subsequent enhancement. This patch does not pretend that newly-created database services automatically appear in the map.
