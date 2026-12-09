import { PageHero } from "@/components/site/page-hero";
import { QuoteRequestForm } from "@/components/shop/quote-request-form";
export default function QuotePage(){return <><PageHero eyebrow="BUSINESS QUOTATIONS" variant="editorial" title="A considered" accent="quotation." description="Select products in the shop, then submit your company and contact details. Our team will review your request and follow up."/><section className="page-section section-container"><QuoteRequestForm/></section></>}
