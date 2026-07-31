import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/navigation";

export const metadata: Metadata = { title: "Curavo Alpha", description: "Din guide til medicin, priser og behandlingsforløb" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="da"><body><Navigation /><main>{children}</main><footer><div className="footer-inner"><strong>Curavo</strong><span>Illustrativ alpha · Ikke lægefaglig rådgivning</span><span>© 2026 Curavo</span></div></footer></body></html>;
}
