"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, Mail, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

const audienceOptions = [
  "Fresher",
  "Experienced",
  "Career gap",
  "Non-IT",
  "College",
  "Business",
];

const interestOptions = [
  "Placement support",
  "L1 Network Support Engineer",
  "Internship & training",
  "Campus recruitment training",
  "IT services",
  "BPO / KPO services",
  "General enquiry",
];

export function EnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [audience, setAudience] = useState(audienceOptions[0]);
  const [interest, setInterest] = useState(interestOptions[0]);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  function buildMessageBody() {
    const lines = [
      `Hello ARSUS team,`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `I am a: ${audience}`,
      `Interested in: ${interest}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function validate(): boolean {
    if (!name.trim()) {
      setError("Please enter your name.");
      return false;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError("Please enter a valid phone number.");
      return false;
    }
    if (!consent) {
      setError("Please tick the consent box to proceed.");
      return false;
    }
    setError(null);
    return true;
  }

  function handleWhatsAppSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const text = encodeURIComponent(buildMessageBody());
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
    setSubmittedNotice(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleEmailFallback() {
    if (!validate()) return;
    const subject = encodeURIComponent(`ARSUS Enquiry: ${interest} (${name.trim()})`);
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form
      onSubmit={handleWhatsAppSubmit}
      noValidate
      className="bento-tile p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="text-xl font-semibold text-ink">Send an enquiry</h3>
        <p className="text-sm text-mute">
          Fill in your details below and continue in WhatsApp or email.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[14px] border border-gold/50 bg-gold/10 p-3.5 text-sm text-gold"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {submittedNotice && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-[14px] border border-leaf/50 bg-leaf/10 p-3.5 text-sm text-ink"
        >
          <CheckCircle2 className="h-4 w-4 text-leaf shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            WhatsApp has been opened with your details. Please press{" "}
            <strong className="font-semibold">Send</strong> in WhatsApp to complete
            your enquiry.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-medium text-mute mb-1.5">
            Name <span className="text-gold">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-mute/50 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-phone" className="block text-xs font-medium text-mute mb-1.5">
            Phone <span className="text-gold">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 93452 01493"
            className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-mute/50 focus:border-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-medium text-mute mb-1.5">
            Email (optional)
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-mute/50 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="enquiry-audience" className="block text-xs font-medium text-mute mb-1.5">
            I am a
          </label>
          <select
            id="enquiry-audience"
            name="audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink focus:border-blue focus:outline-none"
          >
            {audienceOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enquiry-interest" className="block text-xs font-medium text-mute mb-1.5">
            Interested in
          </label>
          <select
            id="enquiry-interest"
            name="interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink focus:border-blue focus:outline-none"
          >
            {interestOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-message" className="block text-xs font-medium text-mute mb-1.5">
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about your background or requirement..."
          className="w-full rounded-[14px] border border-line bg-void px-4 py-2.5 text-sm text-ink placeholder:text-mute/50 focus:border-blue focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="enquiry-consent"
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-line bg-void text-blue focus:ring-blue"
        />
        <label htmlFor="enquiry-consent" className="text-xs text-mute leading-relaxed">
          I agree to share these details with ARSUS Solutions & Services Private Limited
          to respond to my enquiry.
        </label>
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-void transition-all hover:brightness-105 active:scale-[0.98] shadow-[0_0_20px_-4px_rgba(255,201,40,0.4)] cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Continue in WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleEmailFallback}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-void px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-blue cursor-pointer"
        >
          <Mail className="h-4 w-4 text-blue" aria-hidden="true" />
          <span>Send by email instead</span>
        </button>
      </div>
    </form>
  );
}
