import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Users,
  GraduationCap,
  Briefcase,
  RotateCcw,
  Compass,
} from "lucide-react";
import { HeroRouteMap } from "@/components/HeroRouteMap";
import { EnquiryForm } from "@/components/EnquiryForm";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

const audienceIcons = [GraduationCap, Briefcase, RotateCcw, Compass];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroRouteMap />

      {/* 2. Services Bento */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue">
              {homeContent.servicesBento.eyebrow}
            </p>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              {homeContent.servicesBento.title}
            </h2>
            <p className="text-base text-mute">
              {homeContent.servicesBento.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
            {homeContent.servicesBento.items.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`bento-tile group flex flex-col justify-between p-6 sm:p-7 md:col-span-3 ${item.colSpan}`}
              >
                <div className="space-y-3">
                  <h3
                    className={`font-semibold text-ink ${
                      item.featured ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-mute leading-relaxed">
                    {item.description}
                  </p>
                  {item.highlights && (
                    <ul className="pt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-sm text-ink"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-leaf shrink-0"
                            aria-hidden="true"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue group-hover:translate-x-0.5 transition-transform">
                  <span>{item.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who we help */}
      <section className="border-t border-line/70 py-16 sm:py-20 bg-deck/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue">
              {homeContent.whoWeHelp.eyebrow}
            </p>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              {homeContent.whoWeHelp.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.whoWeHelp.items.map((item, idx) => {
              const Icon = audienceIcons[idx % audienceIcons.length];
              return (
                <div key={item.title} className="bento-tile-sm p-6 space-y-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-void text-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="text-sm text-mute leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Career path */}
      <section className="border-t border-line/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue">
                {homeContent.careerPath.eyebrow}
              </p>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                {homeContent.careerPath.title}
              </h2>
            </div>
            <Link
              href="/programs/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
            >
              <span>Explore all programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {homeContent.careerPath.steps.map((s) => (
              <div key={s.step} className="bento-tile p-6 sm:p-7 space-y-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue/15 text-xs font-bold text-blue">
                  {s.step}
                </span>
                <h3 className="text-xl font-semibold text-ink">{s.title}</h3>
                <p className="text-sm text-mute leading-relaxed">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Training domains */}
      <section className="border-t border-line/70 py-16 sm:py-20 bg-deck/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue">
                {homeContent.domains.eyebrow}
              </p>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                {homeContent.domains.title}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5 max-w-2xl">
              {homeContent.domains.items.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-line bg-deck px-4 py-2 text-sm font-medium text-ink"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why choose ARSUS */}
      <section className="border-t border-line/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue">
              {homeContent.whyChoose.eyebrow}
            </p>
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              {homeContent.whyChoose.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeContent.whyChoose.items.map((item) => (
              <div key={item.title} className="bento-tile-sm p-6 space-y-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-5 w-5 text-leaf shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-mute leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Enquiry form and contact details */}
      <section id="enquiry" className="border-t border-line/70 py-16 sm:py-20 bg-deck/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue">
                  Contact us
                </p>
                <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                  Ready to take your next step?
                </h2>
                <p className="text-base text-mute leading-relaxed">
                  Reach out for placement support, training, internships, IT
                  services or BPO/KPO enquiries.
                </p>
              </div>

              <div className="bento-tile-sm p-6 space-y-4 text-sm">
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
      </section>
    </>
  );
}
