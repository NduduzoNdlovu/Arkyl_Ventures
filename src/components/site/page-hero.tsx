import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Compass,
  Layers3,
  LifeBuoy,
  MonitorSmartphone,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ServiceMindMap } from "@/components/site/service-mindmap";
import { ServiceMarquee } from "@/components/site/service-marquee";

type HeroVariant = "split" | "editorial" | "listing";
type HeroVisual =
  | "technology"
  | "business"
  | "software"
  | "web"
  | "shop"
  | "portfolio"
  | "company"
  | "contact"
  | "service";
type MindMapKind = "technology" | "business" | "services" | "company";
type Breadcrumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: HeroVariant;
  visual?: HeroVisual;
  breadcrumbs?: Breadcrumb[];
  watermark?: boolean;
  mindmap?: MindMapKind;
  serviceBackground?: boolean;
};

const visualAssets: Record<
  HeroVisual,
  { src: string; alt: string; tag: string; title: string; detail: string }
> = {
  technology: {
    src: "/images/tech.png",
    alt: "Layered technology systems and connected devices",
    tag: "TECHNOLOGY / 01",
    title: "Connected capability",
    detail: "Support · Systems · Devices",
  },
  business: {
    src: "/images/business.png",
    alt: "Business planning and operational workflow visual",
    tag: "BUSINESS / 02",
    title: "A clearer way forward",
    detail: "Structure · Support · Growth",
  },
  software: {
    src: "/images/v5-software.svg",
    alt: "Application interface and software development visual",
    tag: "SOFTWARE / 03",
    title: "Built around the work",
    detail: "Design · Development · Delivery",
  },
  web: {
    src: "/images/v5-web.svg",
    alt: "Responsive website displayed across desktop and mobile screens",
    tag: "DIGITAL / 04",
    title: "Digital experiences",
    detail: "Web · Content · Experience",
  },
  shop: {
    src: "/images/v5-shop.svg",
    alt: "Curated product and device catalogue visual",
    tag: "ARKYL SHOP / 05",
    title: "Considered choices",
    detail: "Technology · Home · Everyday",
  },
  portfolio: {
    src: "/images/v5-portfolio.svg",
    alt: "A curated arrangement of digital project previews",
    tag: "SELECTED WORK / 06",
    title: "Ideas made tangible",
    detail: "Projects · Products · Progress",
  },
  company: {
    src: "/images/v5-company.svg",
    alt: "Abstract Arkyl Ventures identity and connected business capabilities",
    tag: "ARKYL VENTURES",
    title: "One practical partner",
    detail: "Technology · Business · Possibility",
  },
  contact: {
    src: "/images/v5-contact.svg",
    alt: "Connected communication channels and enquiry workflow",
    tag: "LET'S CONNECT",
    title: "Start a conversation",
    detail: "Listen · Understand · Respond",
  },
  service: {
    src: "/images/v5-technology.svg",
    alt: "Technology and business service capability visual",
    tag: "ARKYL CAPABILITY",
    title: "Made practical",
    detail: "Understand · Plan · Deliver",
  },
};

const visualIcons: Record<HeroVisual, typeof MonitorSmartphone> = {
  technology: MonitorSmartphone,
  business: BriefcaseBusiness,
  software: Code2,
  web: Layers3,
  shop: ShoppingBag,
  portfolio: Compass,
  company: ShieldCheck,
  contact: LifeBuoy,
  service: Code2,
};

function HeroVisualPanel({ visual }: { visual: HeroVisual }) {
  const item = visualAssets[visual];
  const Icon = visualIcons[visual];
  return (
    <div
      className={`page-hero-visual page-hero-visual--${visual}`}
      aria-label={item.alt}
    >
      <div className="page-hero-visual-glow" />
      <Image
        src={item.src}
        alt=""
        fill
        priority={false}
        sizes="(max-width: 900px) 100vw, 48vw"
      />
      <div className="page-hero-visual-top">
        <span>
          <i /> {item.tag}
        </span>
        <span>AV / 05</span>
      </div>
      <div className="page-hero-visual-caption">
        <span className="page-hero-visual-icon">
          <Icon size={18} />
        </span>
        <div>
          <strong>{item.title}</strong>
          <small>{item.detail}</small>
        </div>
        <ArrowUpRight size={17} />
      </div>
      <span className="page-hero-visual-index">ARKYL / VENTURES</span>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  variant = "split",
  visual = "company",
  breadcrumbs,
  watermark = true,
  mindmap,
  serviceBackground = false,
}: PageHeroProps) {
  const hasActions =
    (primaryLabel && primaryHref) || (secondaryLabel && secondaryHref);
  return (
    <section className={`page-hero page-hero--${variant} section-container${serviceBackground ? " page-hero--service-background" : ""}`}>
      {/* {watermark && (
  <div className="page-hero-watermark" aria-hidden="true">
    <Image
      src="/images/logo-icon.png"
      alt=""
      fill
      priority={false}
      sizes="(max-width: 768px) 380px, 760px"
    />
  </div>
)} */}
      {/* <div className="main-section"> */}
      {/* {breadcrumbs?.length ? (
        <nav className="page-hero-breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {breadcrumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`}>
              <i>/</i>{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <strong aria-current="page">{crumb.label}</strong>}
            </span>
          ))}
        </nav>
      ) : null} */}
      <ScrollReveal className="page-hero-copy">
        <span className="section-kicker">
          <span className="eyebrow-line" />
          {eyebrow}
        </span>
        <h1>
          {title} <span>{accent}</span>
        </h1>
        <p>{description}</p>
        {hasActions ? (
          <div className="page-hero-actions">
            {primaryLabel && primaryHref ? (
              <Link className="button button-primary" href={primaryHref}>
                {primaryLabel}
                <ArrowUpRight size={17} />
              </Link>
            ) : null}
            {secondaryLabel && secondaryHref ? (
              <Link className="button button-outline" href={secondaryHref}>
                {secondaryLabel}
                <ArrowUpRight size={17} />
              </Link>
            ) : null}
          </div>
        ) : null}
        {variant === "editorial" ? (
          <span className="page-hero-editorial-note">
            THOUGHTFUL SUPPORT. PRACTICAL POSSIBILITIES.
          </span>
        ) : null}
      </ScrollReveal>
      {variant === "split" ? (
        <ScrollReveal className="page-hero-aside-wrap" delay={0.12}>
          {mindmap ? (
            <ServiceMindMap
              kind={mindmap}
              title={
                mindmap === "technology"
                  ? "TECH"
                  : mindmap === "business"
                    ? "BUSINESS"
                    : mindmap === "services"
                      ? "SERVICES"
                      : "ARKYL"
              }
              subtitle="VENTURES"
            />
          ) : (
            <HeroVisualPanel visual={visual} />
          )}
        </ScrollReveal>
      ) : null}
      {variant === "editorial" ? (
        <div className="page-hero-editorial-mark" aria-hidden="true">
          <Image src="/images/logo-icon.png" alt="" width={150} height={150} />
          <i>ARKYL VENTURES</i>
        </div>
      ) : null}
      {variant === "listing" && mindmap ? (
        <ScrollReveal
          className="page-hero-aside-wrap page-hero-aside-wrap--listing"
          delay={0.12}
        >
          <ServiceMindMap kind={mindmap} title="ARKYL" subtitle="VENTURES" />
        </ScrollReveal>
      ) : variant === "listing" ? (
        <div className="page-hero-listing-mark" aria-hidden="true">
          <span>ARKYL / INDEX</span>
          <i />
        </div>
      ) : null}

      {/* </div> */}
    </section>
  );
}
