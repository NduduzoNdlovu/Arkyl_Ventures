"use client";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "./cart-provider";
export function CartLink(){const {items}=useCart();const count=items.reduce((n,x)=>n+x.quantity,0);return <Link className="shop-cart-link" href="/cart" aria-label={`Shopping cart, ${count} items`}><ShoppingCart size={17}/> Cart <span>{count}</span></Link>}
