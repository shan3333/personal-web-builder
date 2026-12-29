import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { contact } from "./portfolio-data";
import "./globals.css";

const geist = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const siteUrl = "https://shan.authenticbecome.com/";
const siteTitle = "Shan Liu | Software Engineer & Builder";
const siteDescription = "Software Engineer and builder based in the Netherlands, specializing in backend systems, APIs, automation, performance engineering, and AI-assisted product development.";
const socialDescription = "Reliable backend systems, automation tools, and small products for real-world problems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: siteUrl },
  keywords: ["Shan Liu", "Software Engineer", "Backend Engineer", "Software Engineer Netherlands", "Remote Software Engineer", "Symfony Engineer", "Automation Engineer", "AI-assisted Development"],
  openGraph: { title: siteTitle, description: socialDescription, url: siteUrl, siteName: "Shan Liu", type: "website", images: [{ url: "/og-warm.png", width: 1731, height: 909, alt: "Shan Liu — Software Engineer & Builder" }] },
  twitter: { card: "summary_large_image", title: siteTitle, description: socialDescription, images: ["/og-warm.png"] },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: "Shan Liu",
      url: siteUrl,
      image: new URL(contact.profilePhoto, siteUrl).href,
      jobTitle: "Software Engineer",
      description: siteDescription,
      sameAs: [contact.linkedin, contact.github],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      name: siteTitle,
      url: siteUrl,
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}#person` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geist.variable} ${mono.variable}`}>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
  </body></html>;
}
