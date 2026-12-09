"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
export async function updateQuote(formData:FormData){
 const admin=await requireAdmin();const id=String(formData.get("id")||"");const status=String(formData.get("status")||"REQUESTED");
 const allowed=["REQUESTED","IN_REVIEW","DRAFT","SENT","ACCEPTED","DECLINED","EXPIRED"] as const;
 if(!allowed.includes(status as typeof allowed[number]))throw new Error("Invalid quotation status.");
 const note=String(formData.get("note")||"").trim();
 await prisma.quote.update({where:{id},data:{status:status as typeof allowed[number],followUpAt:formData.get("followUpAt")?new Date(String(formData.get("followUpAt"))):null,lastContactedAt:formData.get("contacted")==="on"?new Date():undefined}});
 if(note)await prisma.quoteNote.create({data:{quoteId:id,adminId:admin.id,body:note}});
 revalidatePath("/admin/quotes");revalidatePath(`/admin/quotes/${id}`);redirect(`/admin/quotes/${id}`);
}
