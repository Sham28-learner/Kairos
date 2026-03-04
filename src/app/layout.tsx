import { Outfit, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Kairos | Rewrite the Ending",
  description: "Rewrite the destiny of classic literature. Branch timelines. Inscribe your legacy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <body className="antialiased bg-[#0F172A] text-[#F8FAFC] font-sans pt-[72px]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
