import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import { contactContent } from "@/content/pages";
import { siteConfig } from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: contactContent.title,
  description: contactContent.description,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {contactContent.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {contactContent.headline}
          </h1>
          <p className="text-base text-mute leading-relaxed">
            {contactContent.subheadline}
          </p>
        </div>

        <div id="enquiry" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="bento-tile p-6 space-y-4 text-sm">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-3 text-ink hover:text-blue transition-colors"
              >
                <Phone className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-3 text-ink hover:text-blue transition-colors"
              >
                <Mail className="h-4 w-4 text-blue shrink-0" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <div className="flex items-start gap-3 text-mute">
                <MapPin className="h-4 w-4 text-blue shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.address.full}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.links.whatsappChat}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-deck px-5 py-2.5 text-sm font-medium text-ink hover:border-leaf transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={siteConfig.links.whatsappCommunity}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-deck px-5 py-2.5 text-sm font-medium text-ink hover:border-leaf transition-colors"
              >
                <Users className="h-4 w-4 text-leaf" aria-hidden="true" />
                <span>Join the WhatsApp community</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
