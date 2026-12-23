import type { Metadata } from "next";
import { aboutContent } from "@/content/pages";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: aboutContent.title,
  description: aboutContent.description,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            About us
          </p>
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {aboutContent.title}
          </h1>
          <p className="text-base sm:text-lg text-mute leading-relaxed">
            {aboutContent.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="bento-tile p-7 sm:p-8 space-y-3">
            <h2 className="text-xl font-semibold text-ink">
              {aboutContent.mission.title}
            </h2>
            <p className="text-base text-mute leading-relaxed">
              {aboutContent.mission.text}
            </p>
          </div>

          <div className="bento-tile p-7 sm:p-8 space-y-3">
            <h2 className="text-xl font-semibold text-ink">
              {aboutContent.vision.title}
            </h2>
            <p className="text-base text-mute leading-relaxed">
              {aboutContent.vision.text}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button href="/contact/#enquiry" variant="primary">
            Enquire now
          </Button>
          <Button href="/placement/" variant="secondary">
            Explore placement services
          </Button>
        </div>
      </div>
    </div>
  );
}
