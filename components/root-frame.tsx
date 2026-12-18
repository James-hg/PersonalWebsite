"use client";

import Workspace from "@/components/workspace";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function RootFrame({ children }: { children: ReactNode }) {
    const path = usePathname();
    if (path === "/buki" || path === "/iat210/boardgame") return <>{children}</>;
    const detail = !["/", "/projects", "/contact", "/about", "/skills", "/resume"].includes(path);
    return (
        <div className="portfolio" id="top">
            <a href="#content" className="skip">Skip to content</a>
            <header className="mast wrap">
                <Link href="/" aria-label="JH — James Hoang home" className="mark">JH<span aria-hidden="true">✳</span></Link>
                <nav aria-label="Main">
                    <Link href="/#work">Work</Link>
                    <Link href="/#about">About</Link>
                    <Link href="/contact">Contact</Link>
                    <Link className="resume" href="/resume" aria-current={path === "/resume" ? "page" : undefined}>Resume <ArrowUpRight size={17}/></Link>
                </nav>
                <Workspace/>
            </header>
            <div id="content" tabIndex={-1} className={detail ? "study" : ""}>{children}</div>
            <footer className="wrap end">
                <span>© {new Date().getFullYear()} James Hoang</span>
                <a href="#top">Back to top <ArrowUp size={16}/></a>
            </footer>
        </div>
    );
}
