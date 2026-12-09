import Link from "next/link";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function AdminQuotesPage(){
 const quotes=await prisma.quote.findMany({include:{customer:true,_count:{select:{items:true}}},orderBy:{createdAt:"desc"}});
 return <><header className="admin-page-header"><div><span className="admin-eyebrow">CUSTOMER RELATIONSHIPS</span><h1>Quotation requests</h1><p>Review customer requests, track progress and manage follow-ups.</p></div></header><div className="admin-panel"><div className="admin-panel-heading"><h2>{quotes.length} requests</h2></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Customer / company</th><th>Products</th><th>Received</th><th>Status</th><th></th></tr></thead><tbody>{quotes.map(q=><tr key={q.id}><td><strong>{q.reference}</strong></td><td>{q.customer.companyName||q.customer.fullName}<small>{q.customer.email}</small></td><td>{q._count.items}</td><td>{q.createdAt.toLocaleDateString("en-ZA")}</td><td>{q.status}</td><td><Link href={`/admin/quotes/${q.id}`}>Review</Link></td></tr>)}</tbody></table>{quotes.length===0?<p className="admin-note">No quotation requests have been received.</p>:null}</div></div></>;
}
