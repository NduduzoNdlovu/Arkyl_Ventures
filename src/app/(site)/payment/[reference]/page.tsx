import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { prisma } from "@/lib/prisma";
export const dynamic="force-dynamic";
export default async function PaymentPage({params}:{params:Promise<{reference:string}>}){
 const {reference}=await params;const order=await prisma.order.findUnique({where:{reference},include:{customer:true,items:true,payments:true}});
 if(!order)notFound();
 return <><PageHero eyebrow="PAYMENT" variant="editorial" title="Your order is" accent="prepared." description="Your order has been recorded. Online payment will become available when the selected payment provider is connected."/><section className="page-section section-container"><div className="payment-panel"><span className="section-kicker">ORDER {order.reference}</span><h2>R {Number(order.total).toFixed(2)}</h2><p>Payment status: <strong>{order.payments[0]?.status??"PENDING"}</strong></p><p>This checkout is currently in payment-integration mode. No payment has been collected and the order is not marked as paid. Do not transfer funds manually against this page.</p><p>Customer: {order.customer.fullName} · {order.customer.email}</p><Link className="button button-primary" href="/shop">Continue browsing</Link></div></section></>;
}
