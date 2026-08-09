import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AppStateProvider } from "@/context/AppStateContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Custom T-shirt Studio",
  description: "Design and customize premium T-shirts with a modern UI.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full bg-slate-950 text-slate-100 antialiased">
      <body className="min-h-full">
        <AuthProvider>
          <AppStateProvider>
            <Header />
            <main>{children}</main>
            <Footer />
          </AppStateProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
