import { Nunito_Sans } from "next/font/google";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const nunito = Nunito_Sans({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-main",
});

export const metadata = {
  title: "BankDash",
  description: "Bank dashboard layout with sidebar and header",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-panel">
            <Header />
            <main className="main-content">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}