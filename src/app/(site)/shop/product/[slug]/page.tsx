import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { AddToCartButton } from "@/components/shop/add-to-cart-button";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function ProductDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const product=await prisma.product.findFirst({where:{slug,status:"PUBLISHED",deletedAt:null,category:{active:true}},include:{category:true,images:{orderBy:{sortOrder:"asc"}}}});
 if(!product)notFound();const image=product.images[0]?.url??null;
 return <><PageHero eyebrow={`ARKYL SHOP / ${product.category.name.toUpperCase()}`} variant="editorial" visual="shop" title={product.name} accent="available from Arkyl." description={product.shortDescription||product.description.slice(0,180)} primaryLabel="Browse shop" primaryHref="/shop" secondaryLabel="Request quotation" secondaryHref="/quote"/><section className="page-section section-container product-detail-layout"><div className="product-detail-image">{image?<img src={image} alt={product.name}/>:<span>ARKYL / PRODUCT</span>}</div><div><span className="section-kicker">{product.category.name}</span><h2>{product.name}</h2><p>{product.description}</p><strong className="product-detail-price">R {Number(product.price).toFixed(2)}</strong><p>{product.stockQuantity>0?`${product.stockQuantity} available`: "Currently out of stock"}</p><AddToCartButton product={{productId:product.id,name:product.name,slug:product.slug,price:Number(product.price),imageUrl:image,stockQuantity:product.stockQuantity}}/></div></section></>;
}
