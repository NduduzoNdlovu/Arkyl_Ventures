// import type { Metadata } from "next";
// import { notFound } from "next/navigation";
// import Link from "next/link";
// import Image from "next/image";
// import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
// import { PageHero } from "@/components/site/page-hero";
// import { prisma } from "@/lib/prisma";
// import { ServiceMarquee } from "@/components/site/service-marquee";

// export const dynamic = "force-dynamic";

// type ServiceParams = { params: Promise<{ slug: string }> };

// async function findPublicService(slug: string) {
//   return prisma.service.findFirst({
//     where: {
//       slug,
//       status: "PUBLISHED",
//       isVisible: true,
//       deletedAt: null,
//       category: { active: true },
//     },
//     include: { category: true },
//   });
// }

// export async function generateMetadata({
//   params,
// }: ServiceParams): Promise<Metadata> {
//   const { slug } = await params;
//   const service = await findPublicService(slug);
//   if (!service) return { title: "Service not found | Arkyl Ventures" };
//   return {
//     title: service.seoTitle || `${service.name} | Arkyl Ventures`,
//     description: service.seoDescription || service.shortDescription,
//   };
// }

// export default async function ServiceDetailPage({ params }: ServiceParams) {
//   const { slug } = await params;
//   const service = await findPublicService(slug);
//   if (!service) notFound();


// const relatedServices = await prisma.service.findMany({
//   where: {
//     categoryId: service.categoryId,
//     id: { not: service.id },
//     status: "PUBLISHED",
//     isVisible: true,
//     deletedAt: null,
//     category: { active: true },
//   },
//   select: {
//     name: true,
//     slug: true,
//   },
//   orderBy: [
//     { featured: "desc" },
//     { sortOrder: "asc" },
//     { name: "asc" },
//   ],
//   take: 12,
// });

// const relatedServiceItems = relatedServices.map((item) => ({
//   label: item.name,
//   href: `/services/${item.slug}`,
//   mark: item.name.slice(0, 2).toUpperCase(),
// }));

// console.log("[SERVICE MARQUEE DEBUG]", {
//   currentService: service.name,
//   category: service.category.name,
//   relatedServicesCount: relatedServices.length,
//   relatedServices: relatedServiceItems,
// });
















//   const parentHref =
//     service.category.slug === "technology-it"
//       ? "/technology-it"
//       : service.category.slug === "business-services"
//         ? "/business-services"
//         : `/services/category/${service.category.slug}`;
//   const parentLabel = service.category.name;
//   return (
//     <>
//       <PageHero
//         eyebrow={parentLabel.toUpperCase()}
//         variant="split" mindmap={service.category?.slug === "technology-it" ? "technology" : service.category?.slug === "business-services" ? "business" : "services"}
//         visual={service.slug.includes("web") ? "web" : service.slug.includes("software") || service.slug.includes("development") ? "software" : service.category.slug === "technology-it" ? "technology" : "business"}
//         breadcrumbs={[{ label: "Services", href: "/services" }, { label: parentLabel, href: parentHref }, { label: service.name }]}
//         title={service.name}
//         accent="made practical."
//         description={service.shortDescription}
//         primaryLabel="Enquire about this service"
//         primaryHref="/contact"
//         secondaryLabel={`Back to ${parentLabel}`}
//         secondaryHref={parentHref}
//       />

// <div
//   style={{
//     background: "#00b8d9",
//     color: "#071a2b",
//     padding: "25px",
//     fontWeight: "bold",
//   }}
// >
//   MARQUEE TEST — Related services: {relatedServiceItems.length}
// </div>

// <ServiceMarquee
//   label="EXPLORE RELATED SERVICES"
//   items={relatedServiceItems}
//   />


//           {relatedServiceItems.length > 0 && (
//         <ServiceMarquee
//           label="EXPLORE RELATED SERVICES"
//           items={relatedServiceItems}
//         />
//       )}
//       <section className="page-section section-container service-detail-layout">
//         <div>
//           {service.heroImageUrl ? (
//             <div className="service-detail-image">
//               <Image
//                 src={service.heroImageUrl}
//                 alt={`${service.name} service`}
//                 width={900}
//                 height={520}
//                 unoptimized
//               />
//             </div>
//           ) : null}
//           <span className="section-kicker">HOW WE APPROACH IT</span>
//           <h2>
//             Start with your <span>requirements.</span>
//           </h2>
//           <p className="service-detail-intro">{service.description}</p>
//           <div className="service-detail-points">
//             <div>
//               <CheckCircle2 size={18} />
//               <span>Understand the requirement and current situation.</span>
//             </div>
//             <div>
//               <CheckCircle2 size={18} />
//               <span>Discuss practical options and expected scope.</span>
//             </div>
//             <div>
//               <CheckCircle2 size={18} />
//               <span>
//                 Confirm availability and any quotation before work begins.
//               </span>
//             </div>
//           </div>
//         </div>
//         <aside className="service-detail-aside glass-card">
//           <span className="section-kicker">NEXT STEP</span>
//           <h3>Let&apos;s understand what you need.</h3>
//           <p>
//             Send an enquiry with a little context. We can then confirm whether
//             the service is suitable and discuss the way forward.
//           </p>
//           {service.priceLabel || service.startingPrice ? (
//             <p className="service-price-note">
//               {service.priceLabel ||
//                 `Starting from R${service.startingPrice?.toString()}`}
//             </p>
//           ) : null}
//           <Link className="button button-primary" href="/contact">
//             Make an enquiry <ArrowUpRight size={17} />
//           </Link>
//           <Link className="service-back-link" href={parentHref}>
//             <ArrowLeft size={15} /> Browse {parentLabel}
//           </Link>
//         </aside>
//       </section>
//       <section className="service-disclaimer section-container">
//         <p>
//           Service availability, scope, pricing and delivery timeframes are
//           confirmed individually. No outcome is guaranteed until requirements
//           have been reviewed and agreed.
//         </p>
//       </section>
//     </>
//   );
// }

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { ServiceMarquee } from "@/components/site/service-marquee";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type ServiceParams = {
  params: Promise<{ slug: string }>;
};

async function findPublicService(slug: string) {
  return prisma.service.findFirst({
    where: {
      slug,
      status: "PUBLISHED",
      isVisible: true,
      deletedAt: null,
      category: {
        active: true,
      },
    },
    include: {
      category: true,
    },
  });
}

export async function generateMetadata({
  params,
}: ServiceParams): Promise<Metadata> {
  const { slug } = await params;
  const service = await findPublicService(slug);

  if (!service) {
    return {
      title: "Service not found | Arkyl Ventures",
    };
  }

  return {
    title: service.seoTitle || `${service.name} | Arkyl Ventures`,
    description:
      service.seoDescription || service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceParams) {
  const { slug } = await params;

  // 1. Retrieve the requested service.
  const service = await findPublicService(slug);

  if (!service) {
    notFound();
  }

  // 2. Retrieve other published services in the same category.
  const relatedServices = await prisma.service.findMany({
    where: {
      categoryId: service.categoryId,
      id: {
        not: service.id,
      },
      status: "PUBLISHED",
      isVisible: true,
      deletedAt: null,
      category: {
        active: true,
      },
    },
    select: {
      id: true,
      name: true,
      slug: true,
      icon: true,
    },
    orderBy: [
      { featured: "desc" },
      { sortOrder: "asc" },
      { name: "asc" },
    ],
    take: 12,
  });

  // 3. Prepare the items for the marquee.
  const relatedServiceItems = relatedServices.map((item) => ({
    label: item.name,
    href: `/services/${item.slug}`,
    mark: item.name.slice(0, 2).toUpperCase(),
  }));

  // 4. Determine the parent category destination.
  const parentHref =
    service.category.slug === "technology-it"
      ? "/technology-it"
      : service.category.slug === "business-services"
        ? "/business-services"
        : `/services/category/${service.category.slug}`;

  const parentLabel = service.category.name;

  // 5. Determine the appropriate hero visual.
  const visual = service.slug.includes("web")
    ? "web"
    : service.slug.includes("software") ||
        service.slug.includes("development")
      ? "software"
      : service.category.slug === "technology-it"
        ? "technology"
        : "business";

  const mindmap =
    service.category.slug === "technology-it"
      ? "technology"
      : service.category.slug === "business-services"
        ? "business"
        : "services";

  return (
    <>
      {/* SERVICE HERO */}
      <PageHero
        eyebrow={parentLabel.toUpperCase()}
        variant="split"
        mindmap={mindmap}
        visual={visual}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: parentLabel, href: parentHref },
          { label: service.name },
        ]}
        title={service.name}
        accent="made practical."
        description={service.shortDescription}
        primaryLabel="Enquire about this service"
        primaryHref="/contact"
        secondaryLabel={`Back to ${parentLabel}`}
        secondaryHref={parentHref}
      serviceBackground />

      {/* RELATED SERVICES MARQUEE */}
      {relatedServiceItems.length > 0 && (
        <ServiceMarquee
          label="EXPLORE RELATED SERVICES"
          items={relatedServiceItems}
        />
      )}

      {/* SERVICE INFORMATION */}
      <section className="page-section section-container service-detail-layout">
        <div>
          {service.heroImageUrl && (
            <div className="service-detail-image">
              <Image
                src={service.heroImageUrl}
                alt={`${service.name} service`}
                width={900}
                height={520}
                unoptimized
              />
            </div>
          )}

          <span className="section-kicker">
            HOW WE APPROACH IT
          </span>

          <h2>
            Start with your <span>requirements.</span>
          </h2>

          <p className="service-detail-intro">
            {service.description}
          </p>

          <div className="service-detail-points">
            <div>
              <CheckCircle2 size={18} />
              <span>
                Understand the requirement and current situation.
              </span>
            </div>

            <div>
              <CheckCircle2 size={18} />
              <span>
                Discuss practical options and expected scope.
              </span>
            </div>

            <div>
              <CheckCircle2 size={18} />
              <span>
                Confirm availability and any quotation before work begins.
              </span>
            </div>
          </div>
        </div>

        {/* ENQUIRY PANEL */}
        <aside className="service-detail-aside glass-card">
          <span className="section-kicker">
            NEXT STEP
          </span>

          <h3>
            Let&apos;s understand what you need.
          </h3>

          <p>
            Send an enquiry with a little context. We can then confirm
            whether the service is suitable and discuss the way forward.
          </p>

          {(service.priceLabel || service.startingPrice) && (
            <p className="service-price-note">
              {service.priceLabel ||
                `Starting from R${service.startingPrice?.toString()}`}
            </p>
          )}

          <Link className="button button-primary" href="/contact">
            Make an enquiry
            <ArrowUpRight size={17} />
          </Link>

          <Link className="service-back-link" href={parentHref}>
            <ArrowLeft size={15} />
            Browse {parentLabel}
          </Link>
        </aside>
      </section>

      {/* SERVICE DISCLAIMER */}
      <section className="service-disclaimer section-container">
        <p>
          Service availability, scope, pricing and delivery timeframes
          are confirmed individually. No outcome is guaranteed until
          requirements have been reviewed and agreed.
        </p>
      </section>
    </>
  );
}
