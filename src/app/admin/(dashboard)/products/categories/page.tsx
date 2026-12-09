import { saveCategory } from "@/app/admin/(dashboard)/products/actions";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function ProductCategoriesPage(){
 const categories=await prisma.category.findMany({orderBy:{name:"asc"}});
 return <><header className="admin-page-header"><div><span className="admin-eyebrow">COMMERCE / CATALOGUE</span><h1>Product categories</h1><p>Organise the shop catalogue without changing application code.</p></div></header><div className="admin-panel"><h2>Create a category</h2><form action={saveCategory} className="admin-form-grid"><label className="admin-field">Category name<input name="name" required/></label><label className="admin-field">URL slug<input name="slug" placeholder="Generated from name"/></label><label className="admin-field admin-field-wide">Description<textarea name="description" rows={2}/></label><button className="admin-primary-button" type="submit">Save category</button></form></div><div className="admin-panel"><h2>Existing categories</h2><ul className="admin-simple-list">{categories.map(c=><li key={c.id}><strong>{c.name}</strong><span>/{c.slug} · {c.active?"Active":"Inactive"}</span></li>)}</ul></div></>;
}
