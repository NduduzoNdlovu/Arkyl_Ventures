import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function AdminOrdersPage(){
 const orders=await prisma.order.findMany({include:{customer:true,items:true,payments:true},orderBy:{createdAt:"desc"}});
 return <><header className="admin-page-header"><div><span className="admin-eyebrow">COMMERCE / FULFILMENT</span><h1>Orders</h1><p>Review customer orders, payment state and fulfilment progress.</p></div></header><div className="admin-panel"><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Order status</th><th>Date</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td><strong>{o.reference}</strong></td><td>{o.customer.fullName}<small>{o.customer.email}</small></td><td>{o.items.reduce((n,i)=>n+i.quantity,0)}</td><td>R {Number(o.total).toFixed(2)}</td><td>{o.payments[0]?.status||"PENDING"}</td><td>{o.status}</td><td>{o.createdAt.toLocaleDateString("en-ZA")}</td></tr>)}</tbody></table>{orders.length===0?<p className="admin-note">No orders have been placed.</p>:null}</div></div></>;
}
