import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PolicyPilot — AI Governance Policy Generator",
  description:
    "Generate board-ready AI usage and governance policies in 60 seconds. Compliant with EU AI Act, ISO 42001, and emerging US frameworks.",
  openGraph: {
    title: "PolicyPilot — AI Governance Policy Generator",
    description: "Generate board-ready AI usage and governance policies in 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
