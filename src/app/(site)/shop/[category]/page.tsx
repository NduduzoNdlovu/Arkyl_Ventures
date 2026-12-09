import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { ProductCard } from "@/components/shop/product-card";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function ShopCategoryPage({params}:{params:Promise<{category:string}>}){
 const {category:slug}=await params;
 const category=await prisma.category.findFirst({where:{slug,active:true},include:{products:{where:{status:"PUBLISHED",deletedAt:null},include:{images:{orderBy:{sortOrder:"asc"},take:1}},orderBy:[{featured:"desc"},{name:"asc"}]}}});
 if(!category)notFound();
 return <><PageHero eyebrow="ARKYL SHOP / CATEGORY" variant="listing" visual="shop" title={category.name} accent="available products." description={category.description||`Explore available ${category.name.toLowerCase()} products from Arkyl Ventures.`} primaryLabel="Browse products" primaryHref="#products" secondaryLabel="All products" secondaryHref="/shop"/><section id="products" className="page-section section-container"><div className="shop-product-grid">{category.products.map(p=><ProductCard key={p.id} product={{id:p.id,name:p.name,slug:p.slug,price:Number(p.price),shortDescription:p.shortDescription,stockQuantity:p.stockQuantity,imageUrl:p.images[0]?.url??null}}/>)}</div>{category.products.length===0?<div className="shop-state"><h2>No published products in this category yet.</h2><p>Check back soon or contact us about sourcing a product.</p></div>:null}</section></>;
}
