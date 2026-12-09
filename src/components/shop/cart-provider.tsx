"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
export type CartLine={productId:string;name:string;slug:string;price:number;imageUrl:string|null;quantity:number;stockQuantity:number};
type CartContextValue={items:CartLine[];add:(item:Omit<CartLine,"quantity">)=>void;remove:(id:string)=>void;setQuantity:(id:string,q:number)=>void;clear:()=>void};
const CartContext=createContext<CartContextValue|null>(null);
const STORAGE_KEY="arkyl-shop-cart-v1";
export function CartProvider({children}:{children:ReactNode}){
 const [items,setItems]=useState<CartLine[]>([]);const [ready,setReady]=useState(false);
 useEffect(()=>{try{const value=localStorage.getItem(STORAGE_KEY);if(value)setItems(JSON.parse(value) as CartLine[])}catch{localStorage.removeItem(STORAGE_KEY)}finally{setReady(true)}},[]);
 useEffect(()=>{if(ready)localStorage.setItem(STORAGE_KEY,JSON.stringify(items))},[items,ready]);
 const value=useMemo<CartContextValue>(()=>({
  items,
  add:item=>setItems(current=>{const found=current.find(x=>x.productId===item.productId);if(found)return current.map(x=>x.productId===item.productId?{...x,quantity:Math.min(x.quantity+1,item.stockQuantity)}:x);return item.stockQuantity>0?[...current,{...item,quantity:1}]:current}),
  remove:id=>setItems(current=>current.filter(x=>x.productId!==id)),
  setQuantity:(id,q)=>setItems(current=>current.map(x=>x.productId===id?{...x,quantity:Math.max(1,Math.min(q,x.stockQuantity))}:x)),
  clear:()=>setItems([])
 }),[items]);
 return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart(){const value=useContext(CartContext);if(!value)throw new Error("useCart must be used within CartProvider");return value}
