import type { Metadata } from "next";
import { bpoKpoContent } from "@/content/pages";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: bpoKpoContent.title,
  description: bpoKpoContent.description,
  alternates: { canonical: "/bpo-kpo/" },
};

export default function BpoKpoPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {bpoKpoContent.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {bpoKpoContent.headline}
          </h1>
          <p className="text-base sm:text-lg text-mute leading-relaxed">
            {bpoKpoContent.subheadline}
          </p>
          <div className="pt-2">
            <Button href="/contact/#enquiry" variant="primary">
              Request outsourcing quote
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {bpoKpoContent.services.map((service) => (
            <div key={service.title} className="bento-tile p-6 sm:p-7 space-y-2.5">
              <h2 className="text-xl font-semibold text-ink">{service.title}</h2>
              <p className="text-sm text-mute leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
