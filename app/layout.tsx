import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Raid Protection Analyzer",
  description: "Predict and prevent Discord server raids with AI-powered monitoring."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="340379e5-4dc5-48f4-8925-338189c43dcc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
