import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { programsContent } from "@/content/pages";
import { homeContent } from "@/content/home";
import { Button } from "@/components/Button";
import { InternshipSelector } from "@/components/InternshipSelector";

export const metadata: Metadata = {
  title: programsContent.title,
  description: programsContent.description,
  alternates: { canonical: "/programs/" },
};

export default function ProgramsPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {programsContent.eyebrow}
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {programsContent.headline}
          </h1>
          <p className="text-base sm:text-lg text-mute leading-relaxed">
            {programsContent.subheadline}
          </p>
        </div>

        {/* L1 Network Support Engineer */}
        <section id={programsContent.l1Network.id} className="bento-tile p-7 sm:p-9 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-leaf/15 px-3 py-1 text-xs font-semibold text-leaf">
                {programsContent.l1Network.badge}
              </span>
              <h2 className="text-2xl font-bold text-ink">
                {programsContent.l1Network.title}
              </h2>
            </div>
            <Button href="/contact/#enquiry" variant="primary">
              Enquire for L1 Network
            </Button>
          </div>
          <p className="text-base text-mute max-w-2xl">
            {programsContent.l1Network.description}
          </p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {programsContent.l1Network.topics.map((topic) => (
              <li key={topic} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2
                  className="h-4 w-4 text-leaf shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Internship & training */}
        <section id={programsContent.internship.id} className="bento-tile p-7 sm:p-9 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-ink">
              {programsContent.internship.title}
            </h2>
            <p className="text-base text-mute max-w-2xl">
              {programsContent.internship.description}
            </p>
          </div>

          <InternshipSelector />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {programsContent.internship.highlights.map((hl) => (
              <div key={hl} className="flex items-center gap-2.5 text-sm text-ink">
                <CheckCircle2 className="h-4 w-4 text-leaf shrink-0" aria-hidden="true" />
                <span>{hl}</span>
              </div>
            ))}
          </div>

          <div className="pt-2 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-mute">
              Available domains
            </h3>
            <div className="flex flex-wrap gap-2">
              {homeContent.domains.items.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-line bg-void px-3.5 py-1.5 text-xs font-medium text-ink"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Campus recruitment training */}
        <section id={programsContent.crt.id} className="bento-tile p-7 sm:p-9 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-ink">
              {programsContent.crt.title}
            </h2>
            <p className="text-base text-mute max-w-2xl">
              {programsContent.crt.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {programsContent.crt.modules.map((mod) => (
              <div key={mod.title} className="bento-tile-sm p-5 space-y-1.5">
                <h3 className="text-base font-semibold text-ink">{mod.title}</h3>
                <p className="text-xs text-mute leading-relaxed">
                  {mod.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
