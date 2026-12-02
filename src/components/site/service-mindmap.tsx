import Link from "next/link";
import {
  ArrowUpRight, BriefcaseBusiness, Building2, Cloud, Code2, Cpu,
  Database, FileText, Globe2, Headphones, Laptop, Mail, Monitor,
  Network, Palette, ShieldCheck, ShoppingBag, Smartphone,
  Workflow, Wrench, type LucideIcon,
} from "lucide-react";

type MapKind = "technology" | "business" | "services" | "company";
type Node = { label: string; href: string; icon: LucideIcon; children?: Node[] };

const technology: Node[] = [
  { label: "Support", href: "/services/it-support", icon: Headphones, children: [
    { label: "IT Support", href: "/services/it-support", icon: Headphones },
    { label: "IT Consulting", href: "/services/it-consulting-procurement", icon: ShieldCheck },
  ] },
  { label: "Repairs", href: "/services/computer-repairs", icon: Wrench, children: [
    { label: "Computer Repairs", href: "/services/computer-repairs", icon: Monitor },
    { label: "Laptop Repairs", href: "/services/laptop-repairs", icon: Laptop },
    { label: "Phone Repairs", href: "/services/phone-repairs", icon: Smartphone },
  ] },
  { label: "Web & Digital", href: "/services/website-development", icon: Globe2, children: [
    { label: "Websites", href: "/services/website-development", icon: Globe2 },
    { label: "Ecommerce", href: "/services/ecommerce-development", icon: ShoppingBag },
    { label: "Domains & Hosting", href: "/services/domain-hosting", icon: Cloud },
  ] },
  { label: "Software", href: "/services/custom-software-development", icon: Code2, children: [
    { label: "Custom Software", href: "/services/custom-software-development", icon: Code2 },
    { label: "Business Systems", href: "/services/business-management-systems", icon: Workflow },
    { label: "Database & APIs", href: "/services/database-api-development", icon: Database },
  ] },
  { label: "Connectivity", href: "/services/networking-connectivity", icon: Network, children: [
    { label: "Networking", href: "/services/networking-connectivity", icon: Network },
    { label: "Email Setup", href: "/services/professional-email", icon: Mail },
    { label: "Microsoft 365", href: "/services/microsoft-365", icon: Monitor },
  ] },
  { label: "Devices", href: "/shop/technology", icon: Cpu, children: [
    { label: "Hardware Setup", href: "/services/hardware-software-installation", icon: Cpu },
    { label: "Shop Technology", href: "/shop/technology", icon: ShoppingBag },
  ] },
];

const business: Node[] = [
  { label: "Start-up", href: "/services/business-startup-assistance", icon: BriefcaseBusiness, children: [
    { label: "Business Setup", href: "/services/business-startup-assistance", icon: Building2 },
    { label: "Registration Help", href: "/services/business-registration-assistance", icon: FileText },
  ] },
  { label: "Documents", href: "/services/business-documentation", icon: FileText, children: [
    { label: "Documentation", href: "/services/business-documentation", icon: FileText },
    { label: "Company Profiles", href: "/services/company-profiles", icon: Building2 },
  ] },
  { label: "Administration", href: "/services/business-administration-support", icon: Workflow, children: [
    { label: "Admin Support", href: "/services/business-administration-support", icon: Workflow },
    { label: "Business Support", href: "/services/business-support", icon: Headphones },
  ] },
  { label: "Consulting", href: "/services/business-consulting", icon: Headphones, children: [
    { label: "Business Consulting", href: "/services/business-consulting", icon: Headphones },
    { label: "Automation", href: "/services/business-automation", icon: Cpu },
  ] },
  { label: "Branding", href: "/services/graphic-design-branding", icon: Palette, children: [
    { label: "Graphic Design", href: "/services/graphic-design-branding", icon: Palette },
    { label: "Company Identity", href: "/services/company-profiles", icon: Building2 },
  ] },
  { label: "Enquiries", href: "/services/micro-loan-enquiries", icon: ShieldCheck, children: [
    { label: "Finance Enquiries", href: "/services/micro-loan-enquiries", icon: ShieldCheck },
    { label: "Contact Us", href: "/contact", icon: Mail },
  ] },
];

const services: Node[] = [
  { label: "Technology", href: "/technology-it", icon: Cpu, children: [
    { label: "IT Support", href: "/services/it-support", icon: Headphones },
    { label: "Repairs", href: "/services/computer-repairs", icon: Wrench },
    { label: "Software", href: "/services/custom-software-development", icon: Code2 },
  ] },
  { label: "Business", href: "/business-services", icon: BriefcaseBusiness, children: [
    { label: "Start-up", href: "/services/business-startup-assistance", icon: Building2 },
    { label: "Documents", href: "/services/business-documentation", icon: FileText },
    { label: "Consulting", href: "/services/business-consulting", icon: Headphones },
  ] },
  { label: "Digital", href: "/services/website-development", icon: Globe2, children: [
    { label: "Websites", href: "/services/website-development", icon: Globe2 },
    { label: "Ecommerce", href: "/services/ecommerce-development", icon: ShoppingBag },
  ] },
  { label: "Products", href: "/shop", icon: ShoppingBag, children: [
    { label: "Technology", href: "/shop/technology", icon: Cpu },
    { label: "Smartphones", href: "/shop/smartphones-iphones", icon: Smartphone },
  ] },
];

const company: Node[] = [
  { label: "Our Story", href: "/about", icon: Building2 },
  { label: "Capabilities", href: "/services", icon: Workflow },
  { label: "Our Work", href: "/portfolio", icon: Code2 },
  { label: "Get in Touch", href: "/contact", icon: Mail },
];

const mapData: Record<MapKind, Node[]> = { technology, business, services, company };

export function ServiceMindMap({ kind = "company", title = "ARKYL", subtitle = "VENTURES" }: { kind?: MapKind; title?: string; subtitle?: string }) {
  const nodes = mapData[kind];
  return (
    <div className={`service-mindmap service-mindmap--${kind}`} aria-label={`${title} interactive service mind map`}>
      <div className="mindmap-orbit mindmap-orbit--outer" />
      <div className="mindmap-orbit mindmap-orbit--inner" />
      <div className="mindmap-rotor">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div className={`mindmap-node mindmap-node--${index + 1}`} key={node.label}>
              <Link className="mindmap-node-link" href={node.href} aria-label={`Explore ${node.label}`}>
                <Icon size={19} strokeWidth={1.8} /><span>{node.label}</span>
              </Link>
              {node.children?.length ? (
                <div className="mindmap-branch" aria-label={`${node.label} services`}>
                  <span className="mindmap-branch-label">{node.label.toUpperCase()}</span>
                  {node.children.map((child) => {
                    const ChildIcon = child.icon;
                    return <Link href={child.href} className="mindmap-child" key={child.label}><ChildIcon size={14} /><span>{child.label}</span><ArrowUpRight size={12} className="mindmap-child-arrow" /></Link>;
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="mindmap-center">
        <span className="mindmap-center-mark">A<span>V</span></span>
        <strong>{title}</strong><small>{subtitle}</small>
        <i />
      </div>
      <span className="mindmap-caption">EXPLORE OUR CAPABILITIES</span>
    </div>
  );
}
