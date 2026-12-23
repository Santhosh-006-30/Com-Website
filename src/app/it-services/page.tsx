import type { Metadata } from "next";
import { itServicesContent } from "@/content/pages";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: itServicesContent.title,
  description: itServicesContent.description,
  alternates: { canonical: "/it-services/" },
};

export default function ItServicesPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {itServicesContent.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {itServicesContent.headline}
          </h1>
          <p className="text-base sm:text-lg text-mute leading-relaxed">
            {itServicesContent.subheadline}
          </p>
          <div className="pt-2">
            <Button href="/contact/#enquiry" variant="primary">
              Discuss your project
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {itServicesContent.services.map((service) => (
            <div key={service.title} className="bento-tile p-7 space-y-2.5">
              <h2 className="text-xl font-semibold text-ink">{service.title}</h2>
              <p className="text-sm sm:text-base text-mute leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
