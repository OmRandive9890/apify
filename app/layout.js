import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "./_components/AppSidebar";
import { ClerkProvider, SignedIn, SignedOut } from "@clerk/nextjs";
import Header from "@/components/header";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CRM Workspace",
  description: "Your all in one CRM workplace",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <Script async src="https://www.googletagmanager.com/gtag/js?id=G-D27VV8NJH7"></Script>
          <Script id='google-analytics'>
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-D27VV8NJH7');
            `}
          </Script>
        </head>
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
          <Header />
          {/* Sidebar and related UI only when signed in */}
          <SignedIn>
            <SidebarProvider>
              <div className="flex h-screen">
                {/* Sidebar positioned behind content */}
                <div className="fixed inset-y-0 left-0 z-30">
                  <AppSidebar />
                </div>

                {/* Main content area */}
                <div className="flex-1 ml-0">
                  {/* Trigger button positioned at top */}
                  <div className="fixed top-4 left-4 z-40">
                    <SidebarTrigger />
                  </div>

                  {/* Page content */}
                  {children}
                </div>
              </div>
            </SidebarProvider>
          </SignedIn>

          {/* Show content without sidebar when not signed in */}
          <SignedOut>
            {children}
          </SignedOut>
        </body>
      </html>
    </ClerkProvider>
  );
}