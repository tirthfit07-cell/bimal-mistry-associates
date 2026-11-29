import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ServiceItem } from "@/content/types";
import { ServiceIcon } from "@/components/sections/ServiceIcon";

interface ServiceCardProps {
  service: ServiceItem;
  learnMoreLabel: string;
}

export function ServiceCard({ service, learnMoreLabel }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#C6A15B]">
      <div>
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C6A15B]/40 bg-[#F7F5F0] text-[#7A5C21]">
          <ServiceIcon name={service.icon} className="h-5 w-5" />
        </div>
        <h3 className="mt-5 font-serif text-xl font-semibold text-[#1A1A1A]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 border-t border-[#E5DFD3] pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] transition-colors hover:text-[#1A1A1A]"
        >
          <span>{learnMoreLabel}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}
