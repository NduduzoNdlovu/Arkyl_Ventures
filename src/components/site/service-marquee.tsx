
// import Link from "next/link";
// import { ArrowUpRight } from "lucide-react";

// export type ServiceMarqueeItem = {
//   label: string;
//   href: string;
//   mark?: string;
// };

// type ServiceMarqueeProps = {
//   label?: string;
//   items: ServiceMarqueeItem[];
//   reverse?: boolean;
// };

// export function ServiceMarquee({
//   label = "EXPLORE RELATED SERVICES",
//   items,
//   reverse = false,
// }: ServiceMarqueeProps) {
//   if (!items.length) return null;

//   return (
//     <section
//       className={`service-marquee${reverse ? " is-reverse" : ""}`}
//       aria-label={label}
//     >
//       <div className="service-marquee-heading">
//         <span className="service-marquee-indicator" />
//         <span>{label}</span>
//       </div>

//       <div className="service-marquee-viewport">
//         <div className="service-marquee-track">
//           {[0, 1].map((copy) => (
//             <div
//               className="service-marquee-group"
//               key={copy}
//               aria-hidden={copy === 1}
//             >
//               {items.map((item, index) => (
//                 <Link
//                   className="service-marquee-item"
//                   href={item.href}
//                   key={`${copy}-${item.href}-${index}`}
//                   tabIndex={copy === 1 ? -1 : undefined}
//                 >
//                   <span className="service-marquee-mark">
//                     {item.mark || item.label.slice(0, 2).toUpperCase()}
//                   </span>

//                   <span className="service-marquee-name">
//                     {item.label}
//                   </span>

//                   <ArrowUpRight
//                     className="service-marquee-arrow"
//                     size={14}
//                     aria-hidden="true"
//                   />
//                 </Link>
//               ))}
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

import Link from "next/link";
// import { ArrowUpRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import {ArrowUpRight,BriefcaseBusiness,type LucideIcon,} from "lucide-react";

// export type ServiceMarqueeItem = {
//   label: string;
//   href: string;
//   mark?: string;
// };
export type ServiceMarqueeItem = {
  label: string;
  href: string;
  icon?: string;
};

type ServiceMarqueeProps = {
  label?: string;
  items: ServiceMarqueeItem[];
  reverse?: boolean;
};

export function ServiceMarquee({
  label = "EXPLORE RELATED SERVICES",
  items,
  reverse = false,
}: ServiceMarqueeProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={`service-marquee${reverse ? " is-reverse" : ""}`}
      aria-label={label}
    >
      <div className="service-marquee-inner">

        {/* MARQUEE HEADING */}
        <div className="service-marquee-heading">
          <span className="service-marquee-indicator" />

          <span className="service-marquee-heading-text">
            {label}
          </span>

          <span className="service-marquee-heading-line" />
        </div>

        {/* MARQUEE TRACK */}
        <div className="service-marquee-viewport">
          <div className="service-marquee-track">

            {[0, 1].map((copy) => (
              <div
                className="service-marquee-group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {items.map((item, index) => (
                  <Link
                    className="service-marquee-item"
                    href={item.href}
                    key={`${copy}-${item.href}-${index}`}
                    tabIndex={copy === 1 ? -1 : undefined}
                  >
                {(() => {
  const Icon =
    (LucideIcons as unknown as Record<string, LucideIcon>)[
      item.icon || ""
    ] || BriefcaseBusiness;

  return (
    <span className="service-marquee-mark">
      <Icon
        size={18}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </span>
  );
})()}

                    <span className="service-marquee-name">
                      {item.label}
                    </span>

                    <ArrowUpRight
                      className="service-marquee-arrow"
                      size={15}
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
