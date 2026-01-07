import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
// import AuthProvider from "@/components/Provider/LogProvider";
import LogProvider from "@/components/Provider/LogProvider";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Hero Kidz",
  description: "Best Toy Company in The World",
};

export default function RootLayout({ children }) {
  return (
     <LogProvider>
    <html lang="en">
   
     
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header>
          <Header></Header>
        </header>
        <main className=" container mx-auto min-h-screen">
        {children}
        </main>
        <footer>
          <Footer></Footer>

        </footer>
      </body>
    
    </html>
      </LogProvider>
  );
}