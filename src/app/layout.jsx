import { Noto_Serif, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/Component/Header";
import Footer from "@/Component/Footer";

// Setting up your preferred font
const notoSerif = Noto_Serif({ subsets: ["latin"], weight: ["400", "700"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata = {
  title: "Skrypt | Digital Architecture",
  description: "Building the next gen digital architecture.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${notoSerif.className} bg-[#0B0F15] flex flex-col min-h-screen`}>
        <Header />
        <main className="grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
