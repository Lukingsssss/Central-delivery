import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Central Delivery | Gestão e Delivery", description: "Tudo em um só lugar." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
