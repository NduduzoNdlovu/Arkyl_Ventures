"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@prisma/client";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export async function saveProduct(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const categoryId = String(formData.get("categoryId") || "");
  const description = String(formData.get("description") || "").trim();
  const price = Number(formData.get("price"));
  const stockQuantity = Number(formData.get("stockQuantity"));
  const imageUrl = String(formData.get("imageUrl") || "");
  const status = String(formData.get("status") || "DRAFT");
  if (name.length < 2 || description.length < 5 || !Number.isFinite(price) || price < 0 || !Number.isInteger(stockQuantity) || stockQuantity < 0) {
    throw new Error("Please provide valid product details.");
  }
  const category = await prisma.category.findFirst({ where: { id: categoryId, active: true } });
  if (!category) throw new Error("Select an active product category.");
  const slug = slugify(String(formData.get("slug") || name));
  if (!slug) throw new Error("A valid product URL is required.");

  const values = {
    name, slug, categoryId, description, shortDescription: String(formData.get("shortDescription") || "").trim() || null,
    sku: String(formData.get("sku") || "").trim() || null,
    brand: String(formData.get("brand") || "").trim() || null,
    model: String(formData.get("model") || "").trim() || null,
    price: new Prisma.Decimal(price),
    compareAtPrice: String(formData.get("compareAtPrice") || "").trim() ? new Prisma.Decimal(String(formData.get("compareAtPrice"))) : null,
    stockQuantity,
    status: status === "PUBLISHED" ? "PUBLISHED" : status === "ARCHIVED" ? "ARCHIVED" : "DRAFT",
    featured: formData.get("featured") === "on",
  } as const;

  const existing = id ? await prisma.product.findUnique({ where: { id }, select: { stockQuantity: true } }) : null;
  if (id && !existing) throw new Error("The selected product could not be found.");
  const product = await prisma.$transaction(async (tx) => {
    const saved = id
      ? await tx.product.update({ where: { id }, data: values })
      : await tx.product.create({ data: values });
    const previousStock = existing?.stockQuantity ?? 0;
    const quantityChange = stockQuantity - previousStock;
    if (quantityChange !== 0) {
      await tx.inventoryMovement.create({
        data: {
          productId: saved.id,
          quantityChange,
          reason: id ? "ADMIN_STOCK_ADJUSTMENT" : "INITIAL_STOCK",
          reference: "ADMIN_PRODUCT_FORM",
        },
      });
    }
    return saved;
  });
  if (imageUrl) {
    await prisma.productImage.deleteMany({ where: { productId: product.id } });
    await prisma.productImage.create({ data: { productId: product.id, url: imageUrl, storageKey: imageUrl, altText: `${name} product image` } });
  }
  revalidatePath("/shop");
  revalidatePath(`/shop/${category.slug}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function saveCategory(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") || "").trim();
  const slug = slugify(String(formData.get("slug") || name));
  if (name.length < 2 || !slug) throw new Error("Enter a category name.");
  await prisma.category.upsert({
    where: { slug },
    create: { name, slug, description: String(formData.get("description") || "").trim() || null },
    update: { name, description: String(formData.get("description") || "").trim() || null, active: true },
  });
  revalidatePath("/admin/products/categories");
  revalidatePath("/shop");
  redirect("/admin/products/categories");
}
