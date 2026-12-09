# Arkyl Ventures V6 — Commerce, quotations and brand presentation

## Scope

This patch extends the existing Next.js 15 / React 19 / Prisma 6 application. It does not replace the application or reset the database.

### Included

- Reuses the existing Arkyl logo asset in the public header/footer, administration sidebar/login and editorial hero brand mark.
- Fixes the home hero robot image reference to the existing `public/images/arkyl-human-robot.svg` asset.
- Adds the same robot artwork as a subtle, darkened background layer to the service directory, service category, service detail, Technology & IT and Business Services hero sections. Existing service mind maps remain in place.
- Adds database-backed public product catalogue and product detail pages.
- Adds protected admin product create/edit/list pages, product categories and image upload.
- Adds a cart, checkout/order creation and a payment-stage page.
- Adds product quotation requests with customer/company details, selected products and price snapshots.
- Adds admin quotation request review, status changes, follow-up dates, internal notes and a pre-addressed email follow-up link.
- Adds an admin orders overview.
- Records manual stock changes in the existing `InventoryMovement` table.

## Important implementation boundaries

1. **Payment gateway is not activated by this patch.** The checkout creates a `PENDING_PAYMENT` order and a pending payment record. The payment page explicitly tells the customer that no payment has been collected. Once a provider is selected, implement its server-side checkout creation and signed webhook verification before changing an order/payment to paid. Never trust a browser redirect as proof of payment.
2. **Quotation download is print-ready.** The quotation request document has a print action; the customer chooses **Save as PDF** in the browser print dialog. It is labelled as a quotation request / indicative estimate, not a final binding quote, tax invoice or payment request. A later PDF service can generate a server-side PDF after the final quotation approval workflow is agreed.
3. **Uploads use persistent local storage.** Product images are written to `public/uploads/products`. This is suitable for local development and a single persistent server volume. For serverless or multi-instance hosting, replace the local upload handler with persistent object storage (for example S3-compatible storage, Cloudinary or an equivalent provider) before production deployment.
4. **Initial product media supports one primary image.** The Prisma model already supports multiple `ProductImage` records; a gallery uploader can be added as a separate enhancement.
5. **Stock is checked when an order is created but is not deducted until a payment provider's verified success webhook is implemented.** Do not treat pending orders as paid or fulfilled.

## Apply the patch

Run these commands from the existing Arkyl Ventures project root (the directory containing `package.json`). Commit or back up your current work first.

```cmd
git status --short
git apply --check "C:\path\to\Arkyl-V6-Commerce-Quotations.patch"
git apply "C:\path\to\Arkyl-V6-Commerce-Quotations.patch"
```

If you keep the patch inside the repository, use its actual relative path. The patch uses standard `a/` and `b/` paths and should apply without a `-p` override.

## Database and application setup

The patch includes two ordered Prisma migrations. Apply them; do not reset or drop the database.

For local development:

```cmd
npx prisma migrate dev
npx prisma generate
npm run dev
```

For an already-deployed production database, deploy the checked-in migrations through your normal release process:

```cmd
npx prisma migrate deploy
npx prisma generate
npm run build
```

No new npm dependency is required by this patch.

## Admin workflow

1. Sign in at `/admin`.
2. Open **Product categories** and create the categories needed by the shop.
3. Open **Products → Add product**.
4. Enter product details, price, stock, category and publication status. Upload a JPG, PNG or WebP image (maximum 5 MB).
5. Publish the product. It then appears in `/shop` and its category page.
6. Use **Orders** to review checkout records and payment state.
7. Use **Quotation requests** to review customer company/contact details and selected products, update status, set a follow-up date, record internal notes and open a pre-addressed email follow-up.

The image upload endpoint is protected by the existing admin session. Uploaded images are stored separately from the database; include `public/uploads/products` in your deployment backup policy.

## Customer workflow

- Browse `/shop`, open a product and add it to the cart.
- `/cart` supports quantity changes and removal.
- `/checkout` records a pending order and takes the customer to `/payment/{reference}`. It does not charge a card until a payment provider is integrated.
- To request a quotation instead, add the required products to the cart and choose **Request a quotation**. The form captures the contact person, company name, email, phone, address and additional requirements.
- On submission, the system stores a quotation request and its product/price snapshots, then opens a print-ready request document. The customer can print or save it as PDF.

## Verification checklist

- [ ] `npx prisma migrate dev` completes without resetting the database.
- [ ] `npx prisma generate` completes.
- [ ] `npm run build` completes.
- [ ] Admin can create a category and upload/publish a product.
- [ ] Published products appear in `/shop` and `/shop/{category}`.
- [ ] Cart persists after refresh and quantity changes are respected.
- [ ] Checkout creates a pending order and payment record; no payment is represented as successful.
- [ ] Quotation request stores customer/company/address, products, quantities and price snapshots.
- [ ] Customer can print/save the request document as PDF.
- [ ] Admin can see the request, change status, set follow-up date, add notes and use the email follow-up link.
- [ ] Existing service pages, mind maps, header/footer and admin login remain functional.

## Current limitations / next decisions

- Select the payment provider before implementing live payments and webhook handling.
- Decide delivery/collection pricing and fulfilment rules before accepting real online payments.
- Decide whether approved quotations should become formal, versioned quotations with expiry, tax/VAT treatment, PDF generation and customer acceptance.
- Service quotations should initially remain a separate enquiry workflow. Scope-based services should not inherit product prices or be automatically priced from the product quote calculator.
