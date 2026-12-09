import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export default async function EditProductPage({ params }: { params: Promise<{id:string}> }) {
  const {id}=await params;
  const [product,categories]=await Promise.all([prisma.product.findFirst({where:{id,deletedAt:null},include:{images:{orderBy:{sortOrder:"asc"}}}}),prisma.category.findMany({where:{active:true},orderBy:{name:"asc"}})]);
  if(!product) notFound();
  const productValue = { ...product, price: product.price.toString(), compareAtPrice: product.compareAtPrice?.toString() ?? null };
  return <><header className="admin-page-header"><div><span className="admin-eyebrow">COMMERCE / PRODUCTS</span><h1>Edit product</h1><p>Update product information, image, price and availability.</p></div></header><ProductForm product={productValue} categories={categories.map(({id,name})=>({id,name}))}/></>;
}
