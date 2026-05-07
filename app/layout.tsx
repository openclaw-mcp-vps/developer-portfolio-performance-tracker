import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PortfolioTrack — Monitor Your Dev Portfolio Performance",
  description:
    "Track your developer portfolio site performance, SEO scores, and recruiter engagement. Get actionable insights to land more jobs and clients."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="f8d0ac70-dc8f-49f0-82d1-ce3b54034f9a"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
