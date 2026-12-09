"use client";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "./cart-provider";
export function AddToCartButton({product}:{product:{productId:string;name:string;slug:string;price:number;imageUrl:string|null;stockQuantity:number}}){
 const {add}=useCart();const [added,setAdded]=useState(false);
 return <button className="button button-primary" type="button" disabled={product.stockQuantity<1} onClick={()=>{add(product);setAdded(true);window.setTimeout(()=>setAdded(false),1600)}}>{added?<Check size={16}/>:<ShoppingCart size={16}/>} {product.stockQuantity<1?"Out of stock":added?"Added to cart":"Add to cart"}</button>
}
