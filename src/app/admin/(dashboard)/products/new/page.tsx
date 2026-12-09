import { ProductForm } from "@/components/admin/product-form";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function NewProductPage() {
  const categories = await prisma.category.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  return <><header className="admin-page-header"><div><span className="admin-eyebrow">COMMERCE / PRODUCTS</span><h1>Add product</h1><p>Create a product listing for the Arkyl Shop.</p></div></header>{categories.length ? <ProductForm categories={categories.map(({id,name})=>({id,name}))}/> : <div className="admin-panel"><p>Create a product category before adding products.</p><a className="admin-primary-button" href="/admin/products/categories">Create category</a></div>}</>;
}
