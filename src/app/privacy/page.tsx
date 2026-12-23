import type { Metadata } from "next";
import { privacyContent } from "@/content/pages";

export const metadata: Metadata = {
  title: privacyContent.title,
  description: privacyContent.description,
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">
            {privacyContent.title}
          </h1>
          <p className="text-xs text-mute">{privacyContent.lastUpdated}</p>
        </div>

        <div className="space-y-6">
          {privacyContent.sections.map((section) => (
            <section key={section.heading} className="space-y-2">
              <h2 className="text-lg font-semibold text-ink">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-mute leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
