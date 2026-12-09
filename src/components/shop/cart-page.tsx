"use client";
import Link from "next/link";
import { useCart } from "./cart-provider";
export function CartPage(){
 const {items,remove,setQuantity}=useCart();const total=items.reduce((n,x)=>n+x.price*x.quantity,0);
 if(!items.length)return <section className="shop-state"><h2>Your cart is empty.</h2><p>Browse the Arkyl Shop and add products to continue.</p><Link className="button button-primary" href="/shop">Explore products</Link></section>;
 return <section className="cart-layout"><div className="cart-lines">{items.map(item=><article className="cart-line" key={item.productId}>{item.imageUrl?<img src={item.imageUrl} alt=""/>:<div className="cart-image-placeholder"/>}<div className="cart-line-info"><h2>{item.name}</h2><span>R {item.price.toFixed(2)}</span><label>Quantity <input type="number" min="1" max={item.stockQuantity} value={item.quantity} onChange={e=>setQuantity(item.productId,Number(e.target.value)||1)}/></label></div><button className="text-link" onClick={()=>remove(item.productId)}>Remove</button></article>)}</div><aside className="cart-summary"><span className="section-kicker">ORDER SUMMARY</span><h2>R {total.toFixed(2)}</h2><p>Delivery fees, if applicable, are confirmed at checkout.</p><Link className="button button-primary" href="/checkout">Continue to checkout</Link><Link className="button button-quiet" href="/quote">Request a quotation instead</Link><Link className="text-link" href="/shop">Continue shopping</Link></aside></section>
}
