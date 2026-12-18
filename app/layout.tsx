import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  title: "Mohd Yusuf Khan | Database Support Engineer & SQL Developer",
  description:
    "Portfolio of Mohd Yusuf Khan, a Database Support Engineer with 2 years of experience in MySQL and Microsoft SQL Server, SQL optimization, and QR-code-based tracking systems.",
  keywords: ["Database Support Engineer", "SQL Developer", "MySQL", "SQL Server", "Query Optimization", "Noida"],
  authors: [{ name: "Mohd Yusuf Khan" }],
  openGraph: {
    title: "Mohd Yusuf Khan | Database Support Engineer & SQL Developer",
    description: "MySQL and SQL Server specialist building reliable, scalable, and secure database systems.",
    type: "website",
  },
};

const themeScript = `try{if(localStorage.getItem('theme')!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
