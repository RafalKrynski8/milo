import type { Metadata } from "next";
import "@milo/ui/global.css";

export const metadata: Metadata = {
  title: "Milo - Web",
  description: "Military Companion App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
