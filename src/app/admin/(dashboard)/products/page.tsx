import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ where: { deletedAt: null }, include: { category: true, images: { take: 1 } }, orderBy: { updatedAt: "desc" } });
  return <>
    <header className="admin-page-header"><div><span className="admin-eyebrow">COMMERCE</span><h1>Products</h1><p>Manage product listings, pricing, images and stock availability.</p></div><Link className="admin-primary-button admin-header-action" href="/admin/products/new"><Plus size={16}/> Add product</Link></header>
    <div className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">CATALOGUE</span><h2>{products.length} products</h2></div><Link className="admin-secondary-button" href="/admin/products/categories">Manage categories</Link></div>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><strong>{p.name}</strong><small>{p.sku || p.slug}</small></td><td>{p.category.name}</td><td>R {p.price.toFixed(2)}</td><td>{p.stockQuantity}</td><td>{p.status}</td><td><Link href={`/admin/products/${p.id}`}>Edit</Link></td></tr>)}</tbody></table>{products.length===0?<p className="admin-note">No products have been created yet.</p>:null}</div>
    </div>
  </>;
}
