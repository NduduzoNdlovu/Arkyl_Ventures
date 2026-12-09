import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema=z.object({
 fullName:z.string().trim().min(2).max(120),email:z.email(),phone:z.string().trim().min(7).max(30),
 companyName:z.string().trim().max(160).optional(),address:z.string().trim().min(5).max(500),
 notes:z.string().trim().max(2000).optional(),
 items:z.array(z.object({productId:z.string().min(1),quantity:z.number().int().min(1).max(100)})).min(1).max(50)
});
export async function POST(request:Request){
 const parsed=schema.safeParse(await request.json().catch(()=>null));
 if(!parsed.success)return NextResponse.json({error:"Check the details and selected products."},{status:400});
 const input=parsed.data;
 const quantities=new Map<string,number>();
 for(const line of input.items) quantities.set(line.productId,(quantities.get(line.productId)||0)+line.quantity);
 if([...quantities.values()].some(quantity=>quantity>100))return NextResponse.json({error:"A requested quantity is too large."},{status:400});
 const ids=[...quantities.keys()];
 const products=await prisma.product.findMany({where:{id:{in:ids},status:"PUBLISHED",deletedAt:null,category:{active:true}}});
 if(products.length!==ids.length)return NextResponse.json({error:"One or more selected products are no longer available."},{status:409});
 const byId=new Map(products.map(p=>[p.id,p]));
 for(const [productId,quantity] of quantities){const product=byId.get(productId)!;if(product.stockQuantity<quantity)return NextResponse.json({error:`Insufficient stock for ${product.name}.`},{status:409});}
 const lines=[...quantities.entries()].map(([productId,quantity])=>{const line={productId,quantity};const p=byId.get(line.productId)!;const price=new Prisma.Decimal(p.price);return {productId:p.id,description:p.name,quantity:line.quantity,unitPrice:price,lineTotal:price.mul(line.quantity)}});
 const subtotal=lines.reduce((sum,line)=>sum.add(line.lineTotal),new Prisma.Decimal(0));
 const reference=`AVQ-${new Date().toISOString().slice(0,10).replaceAll("-","")}-${randomUUID().slice(0,6).toUpperCase()}`;
 const quote=await prisma.$transaction(async tx=>{
  const customer=await tx.customer.create({data:{fullName:input.fullName,email:input.email,phone:input.phone,companyName:input.companyName||null,address:input.address}});
  return tx.quote.create({data:{reference,customerId:customer.id,status:"REQUESTED",subtotal,tax:new Prisma.Decimal(0),total:subtotal,requestNotes:input.notes||null,items:{create:lines}}});
 });
 return NextResponse.json({reference:quote.reference,downloadUrl:`/quotes/${quote.reference}/download`},{status:201});
}
