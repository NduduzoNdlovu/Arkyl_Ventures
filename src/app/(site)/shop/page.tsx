import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { ProductCard } from "@/components/shop/product-card";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export const metadata={title:"Shop | Arkyl Ventures",description:"Shop selected technology and everyday products from Arkyl Ventures."};
export default async function ShopPage(){
 const [categories,products]=await Promise.all([
  prisma.category.findMany({where:{active:true,products:{some:{status:"PUBLISHED",deletedAt:null}}},orderBy:{name:"asc"}}),
  prisma.product.findMany({where:{status:"PUBLISHED",deletedAt:null,category:{active:true}},include:{images:{orderBy:{sortOrder:"asc"},take:1}},orderBy:[{featured:"desc"},{createdAt:"desc"}],take:12})
 ]);
 return <><PageHero eyebrow="THE ARKYL SHOP" variant="listing" visual="shop" title="Useful products." accent="Considered choices." description="Explore products selected for work, business and everyday use. Product availability and pricing are updated from our catalogue." primaryLabel="Browse products" primaryHref="#products" secondaryLabel="Request a quotation" secondaryHref="/quote"/>
 <section id="products" className="page-section section-container"><div className="page-section-heading"><span className="section-kicker">SHOP THE CATALOGUE</span><h2>Products available <span>now.</span></h2><p>Browse current listings or explore a product category.</p></div>
 <nav className="shop-category-pills">{categories.map(c=><Link key={c.id} href={`/shop/${c.slug}`}>{c.name}</Link>)}</nav>
 {products.length?<div className="shop-product-grid">{products.map(p=><ProductCard key={p.id} product={{id:p.id,name:p.name,slug:p.slug,price:Number(p.price),shortDescription:p.shortDescription,stockQuantity:p.stockQuantity,imageUrl:p.images[0]?.url??null}}/>)}</div>:<div className="shop-state"><h2>New products are being prepared.</h2><p>There are no published products in the catalogue yet.</p></div>}
 </section><section className="page-callout section-container"><div><span className="section-kicker">BUSINESS AND BULK ORDERS</span><h2>Need a formal <span>quotation?</span></h2><p>Select products and submit your company details for a quotation request.</p></div><Link className="button button-primary" href="/quote">Request a quotation <ArrowUpRight size={17}/></Link></section></>;
}
