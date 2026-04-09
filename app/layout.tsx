import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hemant Agrawal | Fullstack Developer — .NET & React/Next.js",
  description:
    "Portfolio of Hemant Agrawal — Senior Software Engineer specializing in .NET backend architecture, microservices, ASP.NET Web API, and React/Next.js frontends. Architecting from the server up.",
  keywords: [
    "Hemant Agrawal",
    ".NET Developer",
    "Fullstack Developer",
    "React Developer",
    "Next.js Developer",
    "ASP.NET Web API",
    "C# Developer",
    "Microservices",
    "Backend Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Hemant Agrawal", url: "https://github.com/agrawalhemant" }],
  creator: "Hemant Agrawal",
  openGraph: {
    title: "Hemant Agrawal | Fullstack Developer — .NET & React/Next.js",
    description:
      "Senior Software Engineer specializing in .NET backend architecture, microservices, and React/Next.js frontends. Architecting from the server up.",
    type: "website",
    locale: "en_US",
    siteName: "Hemant Agrawal Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hemant Agrawal | Fullstack Developer — .NET & React/Next.js",
    description:
      "Senior Software Engineer specializing in .NET backend architecture and React/Next.js frontends.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
