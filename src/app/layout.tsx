import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Junaid Majeed | AI Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of Junaid Majeed — AI Software Engineer & Full-Stack Developer based in Islamabad, Pakistan. Crafting RAG architectures, legal AI tools, blood donation networks, and scalable web apps.",
  keywords: [
    "Junaid Majeed",
    "AI Software Engineer",
    "Full-Stack Developer",
    "Islamabad",
    "Pakistan",
    "JurisSight",
    "Blood Konnector",
    "Startonlive",
    "NorthNode",
    "React",
    "Next.js",
    "Python",
    "LLM Integration",
    "RAG",
  ],
  authors: [{ name: "Junaid Majeed" }],
  openGraph: {
    title: "Junaid Majeed | AI Software Engineer & Full-Stack Developer",
    description:
      "Crafting intelligence-driven web applications, legal AI platforms, and real-time streaming tools.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Junaid Majeed | AI Software Engineer & Full-Stack Developer",
    description:
      "AI Software Engineer & Full-Stack Developer based in Islamabad, Pakistan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} scroll-smooth dark`}
    >
      <body className="min-h-screen bg-[#08090d] text-slate-100 font-body antialiased selection:bg-[#10b981] selection:text-[#08090d]">
        {children}
      </body>
    </html>
  );
}
