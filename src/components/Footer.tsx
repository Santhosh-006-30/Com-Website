import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Users } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-void pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt="ARSUS Solutions & Services"
                width={140}
                height={42}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-mute leading-relaxed max-w-sm">
              {siteConfig.tagline}
            </p>
            <div className="flex items-start gap-2.5 text-sm text-mute">
              <MapPin className="h-4 w-4 text-blue shrink-0 mt-1" aria-hidden="true" />
              <span>{siteConfig.address.full}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-ink">Explore</h2>
            <ul className="space-y-2 text-sm text-mute">
              <li>
                <Link href="/placement/" className="hover:text-ink transition-colors">
                  Placement services
                </Link>
              </li>
              <li>
                <Link href="/programs/" className="hover:text-ink transition-colors">
                  Programs & training
                </Link>
              </li>
              <li>
                <Link href="/it-services/" className="hover:text-ink transition-colors">
                  IT services
                </Link>
              </li>
              <li>
                <Link href="/bpo-kpo/" className="hover:text-ink transition-colors">
                  BPO / KPO
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-ink transition-colors">
                  About ARSUS
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-ink transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-ink">Connect</h2>
            <ul className="space-y-2.5 text-sm text-mute">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-ink transition-colors"
                >
                  <Phone className="h-4 w-4 text-blue" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="inline-flex items-center gap-2 hover:text-ink transition-colors"
                >
                  <Mail className="h-4 w-4 text-blue" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.whatsappChat}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ink transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-leaf" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.whatsappCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ink transition-colors"
                >
                  <Users className="h-4 w-4 text-leaf" aria-hidden="true" />
                  <span>Join the WhatsApp community</span>
                </a>
              </li>
            </ul>

            <div className="pt-2 flex flex-wrap gap-3 text-xs font-medium text-mute">
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-3 py-1.5 hover:border-blue hover:text-ink transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-3 py-1.5 hover:border-blue hover:text-ink transition-colors"
              >
                Facebook
              </a>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-3 py-1.5 hover:border-blue hover:text-ink transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* WhatsApp QR */}
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end space-y-2.5">
            <h2 className="text-sm font-semibold text-ink">WhatsApp community</h2>
            <div className="rounded-2xl bg-white p-2.5 shadow-sm">
              <img
                src="/images/whatsapp-qr.png"
                alt="QR code to join the ARSUS WhatsApp community"
                width={120}
                height={120}
                className="h-28 w-28 object-contain"
              />
            </div>
            <p className="text-xs text-mute lg:text-right max-w-[200px]">
              Scan to join our WhatsApp community for job updates and announcements.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:items-center">
          <p>{siteConfig.footer.copyright}</p>
          <Link
            href={siteConfig.footer.privacyHref}
            className="hover:text-ink transition-colors"
          >
            {siteConfig.footer.privacyLabel}
          </Link>
        </div>
      </div>
    </footer>
  );
}
