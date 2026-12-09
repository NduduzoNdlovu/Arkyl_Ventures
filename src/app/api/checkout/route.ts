import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema=z.object({fullName:z.string().trim().min(2).max(120),email:z.email(),phone:z.string().trim().min(7).max(30),companyName:z.string().trim().max(160).optional(),deliveryMethod:z.enum(["DELIVERY","COLLECTION"]),address:z.string().trim().max(500).optional(),items:z.array(z.object({productId:z.string().min(1),quantity:z.number().int().min(1).max(50)})).min(1).max(50)}).refine(value=>value.deliveryMethod==="COLLECTION"||Boolean(value.address&&value.address.trim().length>=5),{message:"Enter a delivery address.",path:["address"]});
export async function POST(request:Request){
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Please check your checkout details."},{status:400});
 const input=parsed.data;const quantities=new Map<string,number>();for(const line of input.items)quantities.set(line.productId,(quantities.get(line.productId)||0)+line.quantity);if([...quantities.values()].some(q=>q>50))return NextResponse.json({error:"A product quantity cannot exceed 50."},{status:400});const ids=[...quantities.keys()];
 const products=await prisma.product.findMany({where:{id:{in:ids},status:"PUBLISHED",deletedAt:null,category:{active:true}}});
 if(products.length!==ids.length)return NextResponse.json({error:"A product is no longer available."},{status:409});
 const map=new Map(products.map(p=>[p.id,p]));
 for(const [productId,quantity] of quantities){const p=map.get(productId)!;if(p.stockQuantity<quantity)return NextResponse.json({error:`Insufficient stock for ${p.name}.`},{status:409});}
 const lines=[...quantities.entries()].map(([productId,quantity])=>{const p=map.get(productId)!;const price=new Prisma.Decimal(p.price);return {productId:p.id,productName:p.name,sku:p.sku,quantity,unitPrice:price,lineTotal:price.mul(quantity)}});
 const subtotal=lines.reduce((sum,line)=>sum.add(line.lineTotal),new Prisma.Decimal(0));
 const reference=`AVO-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${randomUUID().slice(0,6).toUpperCase()}`;
 const order=await prisma.$transaction(async tx=>{
  const customer=await tx.customer.create({data:{fullName:input.fullName,email:input.email,phone:input.phone,companyName:input.companyName||null,address:input.deliveryMethod==="DELIVERY"?input.address||null:null}});
  const created=await tx.order.create({data:{reference,customerId:customer.id,status:"PENDING_PAYMENT",subtotal,deliveryFee:new Prisma.Decimal(0),total:subtotal,deliveryMethod:input.deliveryMethod,deliveryAddress:input.deliveryMethod==="DELIVERY"?{address:input.address||""}:Prisma.JsonNull,items:{create:lines}}});
  await tx.payment.create({data:{orderId:created.id,provider:"PENDING_INTEGRATION",status:"PENDING",amount:subtotal,currency:"ZAR"}});
  return created;
 });
 return NextResponse.json({reference:order.reference,paymentUrl:`/payment/${order.reference}`},{status:201});
}
