import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
    title: string;
    label: string;
    intro: string;
    children: ReactNode;
    links?: [string, string][];
    teaser?: string;
};

export default function CaseStudy({title, label, intro, children, links, teaser}: Props) {
    return (
        <main className="wrap case">
            <Link className="returnLink" href={teaser ? "/#in-progress" : "/#work"}>
                <ArrowLeft size={18}/> {teaser ? "In progress" : "Selected work"}
            </Link>
            <header>
                <p className="mono status">{label}</p>
                <h1>{title}</h1>
                <p>{intro}</p>
                {links && <div className="actions">{links.map(([name, url]) =>
                    <a className="inkButton" key={url} href={url} target="_blank" rel="noopener noreferrer">{name}<ArrowUpRight size={18}/></a>
                )}</div>}
            </header>
            {children}
            {teaser && <section><h2>Stay tuned.</h2><p>{teaser}</p></section>}
        </main>
    );
}
