import type { Metadata } from "next";
import { CheckCircle2, Info } from "lucide-react";
import { placementContent } from "@/content/pages";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: placementContent.title,
  description: placementContent.description,
  alternates: { canonical: "/placement/" },
};

export default function PlacementPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {placementContent.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {placementContent.headline}
          </h1>
          <p className="text-base sm:text-lg text-mute leading-relaxed">
            {placementContent.subheadline}
          </p>
          <div className="pt-2">
            <Button href="/contact/#enquiry" variant="primary">
              Enquire for placement support
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {placementContent.services.map((item) => (
            <div key={item.title} className="bento-tile-sm p-6 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="h-5 w-5 text-leaf shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
              </div>
              <p className="text-sm text-mute leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-ink">
            {placementContent.howItWorks.title}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {placementContent.howItWorks.steps.map((s) => (
              <div key={s.step} className="bento-tile-sm p-5 space-y-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue/15 text-xs font-bold text-blue">
                  {s.step}
                </span>
                <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                <p className="text-xs text-mute leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-[14px] border border-line bg-deck/60 p-4 text-sm text-mute">
          <Info className="h-4 w-4 text-blue shrink-0 mt-0.5" aria-hidden="true" />
          <p>{placementContent.note}</p>
        </div>
      </div>
    </div>
  );
}
