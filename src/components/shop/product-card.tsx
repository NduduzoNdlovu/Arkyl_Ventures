"use client";
import Link from "next/link";
import { AddToCartButton } from "./add-to-cart-button";
export function ProductCard({product}:{product:{id:string;name:string;slug:string;price:number;shortDescription:string|null;stockQuantity:number;imageUrl:string|null}}){
 return <article className="shop-product-card"><Link href={`/shop/product/${product.slug}`} className="shop-product-image">{product.imageUrl?<img src={product.imageUrl} alt={product.name}/>:<span>ARKYL / PRODUCT</span>}</Link><div className="shop-product-copy"><span className="shop-label">{product.stockQuantity>0?"AVAILABLE":"OUT OF STOCK"}</span><h3><Link href={`/shop/product/${product.slug}`}>{product.name}</Link></h3><p>{product.shortDescription||"Explore product specifications and availability."}</p><strong>R {product.price.toFixed(2)}</strong><AddToCartButton product={{productId:product.id,name:product.name,slug:product.slug,price:product.price,imageUrl:product.imageUrl,stockQuantity:product.stockQuantity}}/></div></article>
}
