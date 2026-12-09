import { PageHero } from "@/components/site/page-hero";
import { CartPage } from "@/components/shop/cart-page";
export default function CartRoute(){return <><PageHero eyebrow="ARKYL SHOP" variant="editorial" title="Your shopping" accent="cart." description="Review quantities and products before continuing to checkout."/><section className="page-section section-container"><CartPage/></section></>}
