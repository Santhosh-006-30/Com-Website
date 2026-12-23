export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const siteConfig = {
  name: "ARSUS Solutions & Services Private Limited",
  shortName: "ARSUS",
  tagline: "Placement support, training, internships, IT services and BPO/KPO services.",
  url: "https://arsus.in",
  phone: "+91 93452 01493",
  phoneHref: "tel:+919345201493",
  whatsappNumber: "919345201493",
  email: "info@arsus.in",
  emailHref: "mailto:info@arsus.in",
  address: {
    line1: "15/4, Savithiri Nagar, 1st Floor",
    line2: "Ashok Nagar, Coimbatore 641001",
    state: "Tamil Nadu, India",
    full: "15/4, Savithiri Nagar, 1st Floor, Ashok Nagar, Coimbatore 641001, Tamil Nadu, India",
  },
  links: {
    whatsappChat: "https://wa.me/message/RYWSZNRYHAMKE1",
    whatsappCommunity: "https://chat.whatsapp.com/KfjjHFxGzUm61sAqVE6kaL",
    facebook: "https://www.facebook.com/ArsusSolutions",
    linkedin: "https://www.linkedin.com/in/arsus-solutions-10609124b",
    instagram: "https://instagram.com/arsussolutions",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Placement", href: "/placement/" },
    { label: "Programs", href: "/programs/" },
    {
      label: "Services",
      href: "/it-services/",
      children: [
        {
          label: "IT services",
          href: "/it-services/",
          description: "Custom software, web, mobile apps and staffing",
        },
        {
          label: "BPO / KPO",
          href: "/bpo-kpo/",
          description: "Process outsourcing, XML, EPUB 3 and accessible PDF",
        },
      ],
    },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ] as NavItem[],
  cta: {
    label: "Enquire now",
    href: "/contact/#enquiry",
  },
  footer: {
    copyright: "ARSUS Solutions & Services Private Limited. All rights reserved.",
    privacyLabel: "Privacy policy",
    privacyHref: "/privacy/",
  },
};
