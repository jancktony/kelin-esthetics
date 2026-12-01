import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kelin-esthetics.vercel.app"),
  title: "Kelin Esthetics · Faciales y masajes en Riohacha",
  description:
    "Limpieza facial, hidratación, control del acné, masaje relajante y masaje reductor en Riohacha, La Guajira. Agenda por WhatsApp.",
  openGraph: {
    title: "Kelin Esthetics",
    description: "Faciales y masajes en Riohacha, La Guajira. Agenda por WhatsApp.",
    locale: "es_CO",
    type: "website",
    images: ["/marca/monograma.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#F4ECE0",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CO">
      <body>{children}</body>
    </html>
  );
}
