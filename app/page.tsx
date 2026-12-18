import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("home");
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Computer from "@/components/computer";
import Projects from "@/components/sections/projects";
import About from "@/components/sections/about";

export default function Page() {
    return (
        <main>
            <section className="intro wrap">
                <div>
                    <p className="mono status">Open to co-op opportunities</p>
                    <h1>James<br/>Hoang<span>.</span></h1>
                    <p className="bio">I’m a Computing Science student at SFU in Vancouver. I build backend systems and I’m exploring cloud computing with AWS.</p>
                    <div className="actions">
                        <a className="inkButton" href="#work">View work <ArrowDown size={18}/></a>
                        <a href="https://github.com/James-hg" aria-label="GitHub"><Github/></a>
                        <a href="https://www.linkedin.com/in/jameshoang06/" aria-label="LinkedIn"><Linkedin/></a>
                        <a href="mailto:chemhoang2304@gmail.com" aria-label="Email James"><Mail/></a>
                    </div>
                </div>
                <Computer/>
            </section>
            <Projects/>
            <About/>
            <div className="wrap hello">
                <Link href="/contact">Get in touch <ArrowUpRight/></Link>
            </div>
        </main>
    );
}
