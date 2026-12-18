import React from "react";
import type { Metadata } from "next";
import RootFrame from "@/components/root-frame";

import "./globals.css";
import "./portfolio.css";
import "./desktop.css";
import Script from "next/script";

export const metadata: Metadata = {
    metadataBase: new URL("https://www.jameshoang.com"),
    title: "James Hoang — Software Developer",
    description:
        "James Hoang, SFU Computing Science student and Stoney Creek Tech Lead at SFU Blueprint. Projects in backend development, cloud computing and games.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `try{const theme=localStorage.getItem("jh-theme");document.documentElement.classList.toggle("dark",theme?theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch{}`,
                    }}
                />
            </head>
            <body className="font-sans antialiased">
                <RootFrame>{children}</RootFrame>
                {process.env.VERCEL_ENV === "production" && (
                    <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
                )}
            </body>
        </html>
    );
}
