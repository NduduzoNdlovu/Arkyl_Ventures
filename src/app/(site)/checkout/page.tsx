import { PageHero } from "@/components/site/page-hero";
import { CheckoutForm } from "@/components/shop/checkout-form";
export default function CheckoutPage(){return <><PageHero eyebrow="SECURE CHECKOUT" variant="editorial" title="Complete your" accent="order." description="Provide your details and review your order before proceeding to the payment stage."/><section className="page-section section-container"><CheckoutForm/></section></>}
