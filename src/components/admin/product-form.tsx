"use client";

import { useState } from "react";
import type { Category } from "@prisma/client";
import { saveProduct } from "@/app/admin/(dashboard)/products/actions";

type ProductFormValue = { id: string; name: string; slug: string; sku: string | null; brand: string | null; model: string | null; price: string; compareAtPrice: string | null; stockQuantity: number; status: string; categoryId: string; description: string; shortDescription: string | null; featured: boolean; images: { url: string }[] };
type Props = { categories: Pick<Category, "id" | "name">[]; product?: ProductFormValue };

export function ProductForm({ categories, product }: Props) {
  const [imageUrl, setImageUrl] = useState(product?.images[0]?.url ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  async function upload(file?: File) {
    if (!file) return;
    setUploading(true);
    setUploadError("");
    try {
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/admin/uploads", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Image upload failed.");
      setImageUrl(result.url);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return <form action={saveProduct} className="admin-form-panel">
    {product ? <input type="hidden" name="id" value={product.id} /> : null}
    <input type="hidden" name="imageUrl" value={imageUrl} />
    <section className="admin-form-section"><div><span className="admin-eyebrow">PRODUCT INFORMATION</span><h2>Product details</h2></div>
      <div className="admin-form-grid">
        <label className="admin-field admin-field-wide">Product name<input name="name" required minLength={2} defaultValue={product?.name ?? ""} /></label>
        <label className="admin-field">URL slug<input name="slug" defaultValue={product?.slug ?? ""} placeholder="Generated from product name" /></label>
        <label className="admin-field">Category<select name="categoryId" required defaultValue={product?.categoryId ?? ""}><option value="">Select category</option>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="admin-field">SKU<input name="sku" defaultValue={product?.sku ?? ""} /></label>
        <label className="admin-field">Brand<input name="brand" defaultValue={product?.brand ?? ""} /></label>
        <label className="admin-field">Model<input name="model" defaultValue={product?.model ?? ""} /></label>
        <label className="admin-field">Selling price (ZAR)<input name="price" type="number" min="0" step="0.01" required defaultValue={product?.price.toString() ?? ""} /></label>
        <label className="admin-field">Previous price (optional)<input name="compareAtPrice" type="number" min="0" step="0.01" defaultValue={product?.compareAtPrice?.toString() ?? ""} /></label>
        <label className="admin-field">Stock quantity<input name="stockQuantity" type="number" min="0" step="1" required defaultValue={product?.stockQuantity ?? 0} /></label>
        <label className="admin-field">Publication<select name="status" defaultValue={product?.status ?? "DRAFT"}><option value="DRAFT">Draft</option><option value="PUBLISHED">Published</option><option value="ARCHIVED">Archived</option></select></label>
        <label className="admin-field admin-field-wide">Short description<textarea name="shortDescription" rows={2} defaultValue={product?.shortDescription ?? ""} /></label>
        <label className="admin-field admin-field-wide">Full description<textarea name="description" rows={5} required minLength={5} defaultValue={product?.description ?? ""} /></label>
      </div>
    </section>
    <section className="admin-form-section"><div><span className="admin-eyebrow">PRODUCT MEDIA</span><h2>Primary product image</h2><p>Upload JPG, PNG or WebP images up to 5 MB.</p></div>
      <div className="admin-product-upload">
        {imageUrl ? <img src={imageUrl} alt="Product preview" /> : <span>No product image selected</span>}
        <label className="admin-secondary-button">Choose image<input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={event => upload(event.target.files?.[0])} /></label>
        {uploading ? <small>Uploading image…</small> : null}
        {uploadError ? <p className="admin-alert">{uploadError}</p> : null}
      </div>
      <label className="admin-check-grid"><span><input type="checkbox" name="featured" defaultChecked={product?.featured ?? false} /> Feature this product</span></label>
    </section>
    <div className="admin-form-actions"><a className="admin-secondary-button" href="/admin/products">Cancel</a><button className="admin-primary-button" disabled={uploading} type="submit">{product ? "Save product" : "Create product"}</button></div>
  </form>;
}
