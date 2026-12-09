"use client";
import { useState } from "react";
import { useCart } from "./cart-provider";
export function QuoteRequestForm(){
 const {items,clear}=useCart();const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [download,setDownload]=useState("");
 async function submit(form:FormData){
  setBusy(true);setError("");
  try{const response=await fetch("/api/quotes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fullName:form.get("fullName"),email:form.get("email"),phone:form.get("phone"),companyName:form.get("companyName"),address:form.get("address"),notes:form.get("notes"),items:items.map(x=>({productId:x.productId,quantity:x.quantity}))})});const result=await response.json();if(!response.ok)throw new Error(result.error||"Unable to submit quotation request.");setDownload(result.downloadUrl);clear()}catch(e){setError(e instanceof Error?e.message:"Unable to submit request.")}finally{setBusy(false)}
 }
 if(!items.length&&!download)return <div className="shop-state"><h2>Choose the products you need.</h2><p>Add products to your cart, then return here to submit your company quotation request.</p><a className="button button-primary" href="/shop">Browse products</a></div>;
 return <form className="commerce-form" onSubmit={e=>{e.preventDefault();void submit(new FormData(e.currentTarget))}}>
 {download?<div className="quote-success"><h2>Quotation request received.</h2><p>Your request has been recorded. Arkyl Ventures will review product availability and follow up with you.</p><a className="button button-primary" href={download}>View / download quotation document</a></div>:<>
 <span className="section-kicker">COMPANY AND CONTACT DETAILS</span><div className="commerce-fields">
 <label>Contact person<input name="fullName" required minLength={2}/></label><label>Company name<input name="companyName"/></label><label>Email address<input name="email" type="email" required/></label><label>Phone number<input name="phone" type="tel" required/></label><label className="field-wide">Company / delivery address<textarea name="address" rows={3} required minLength={5}/></label><label className="field-wide">Additional requirements<textarea name="notes" rows={3}/></label>
 </div><div className="quote-selected"><strong>Selected products</strong>{items.map(x=><p key={x.productId}>{x.name} × {x.quantity} <span>R {(x.price*x.quantity).toFixed(2)}</span></p>)}</div>
 {error?<p className="admin-alert" role="alert">{error}</p>:null}<button className="button button-primary" disabled={busy} type="submit">{busy?"Submitting…":"Submit quotation request"}</button></>}
 </form>
}
