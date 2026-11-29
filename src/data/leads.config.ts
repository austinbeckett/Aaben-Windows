import type { LeadsConfig } from "@beckettsystems/leads/types";
import { site } from "./site";

export const leadsConfig: LeadsConfig = {
  clientName: site.legalName,
  to: site.emails.quotes,
  siteUrl: site.url,
  phone: site.phone,
  phoneHref: site.phoneHref,
  brand: {
    // TODO: upload the logo to beckettsystems.ca/email/clients/ before launch.
    logoUrl: "https://www.beckettsystems.ca/email/clients/aaben.png",
    logoWidth: 140,
    fontsUrl: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&display=swap",
    headingFont: "'Hanken Grotesk'",
    bodyFont: "'Hanken Grotesk'",
    brand: "#1D4F37",
    brandDark: "#153A29",
    brandSoft: "#DFF1FA",
    pageBg: "#F7FBFD",
    border: "#CFE3EC",
    text: "#18261F",
    muted: "#3D4E45",
  },
  // Customer confirmations need a verified notify.aaben.com sender in Resend.
  // Uncomment once LEADS_CONFIRM_API_KEY is set for this project.
  // confirmation: {
  //   from: '"Aaben Windows & Doors" <info@notify.aaben.com>',
  //   replyTo: site.emails.quotes,
  // },
};
