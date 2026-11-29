import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { firmDetails } from "@/content/site";

interface ContactMapBlockProps {
  showWhatsAppLink?: boolean;
  whatsappLabel?: string;
}

export function ContactMapBlock({
  showWhatsAppLink = false,
  whatsappLabel = "Contact on WhatsApp",
}: ContactMapBlockProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Details card */}
      <div className="flex flex-col justify-between rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7 sm:p-8 lg:col-span-5">
        <div className="space-y-6">
          <div className="flex items-start gap-3.5">
            <MapPin
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-[#7A5C21]"
            />
            <div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Office Address
              </h3>
              <address className="mt-1 not-italic text-sm leading-relaxed text-[#4A4A4A]">
                {firmDetails.address.full}
              </address>
              <a
                href={firmDetails.address.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5C21] underline-offset-4 hover:underline"
              >
                <span>Open in Google Maps</span>
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Phone
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-[#7A5C21]"
            />
            <div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Telephone
              </h3>
              <a
                href={firmDetails.contact.phoneHref}
                className="mt-1 inline-block text-sm font-medium text-[#1A1A1A] underline-offset-4 hover:text-[#7A5C21] hover:underline"
              >
                {firmDetails.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Mail
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-[#7A5C21]"
            />
            <div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Email
              </h3>
              <a
                href={firmDetails.contact.emailHref}
                className="mt-1 inline-block break-all text-sm font-medium text-[#1A1A1A] underline-offset-4 hover:text-[#7A5C21] hover:underline"
              >
                {firmDetails.contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Clock
              aria-hidden="true"
              className="mt-1 h-5 w-5 shrink-0 text-[#7A5C21]"
            />
            <div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Working Hours
              </h3>
              <p className="mt-1 text-sm text-[#4A4A4A]">
                {firmDetails.contact.workingHours}
              </p>
            </div>
          </div>
        </div>

        {showWhatsAppLink && (
          <div className="mt-8 border-t border-[#E5DFD3] pt-5">
            <a
              href={`https://wa.me/${firmDetails.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#7A5C21] underline underline-offset-4 hover:text-[#1A1A1A]"
            >
              <span>{whatsappLabel}</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Google Maps Embed */}
      <div className="overflow-hidden rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] lg:col-span-7">
        <iframe
          title={`Map showing ${firmDetails.name} office at ${firmDetails.address.full}`}
          src={firmDetails.address.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen={false}
          className="h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-[380px]"
        />
      </div>
    </div>
  );
}
