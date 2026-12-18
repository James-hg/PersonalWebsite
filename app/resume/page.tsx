import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("resume");
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import "./resume.css";



const courses = [
    ["213", "Object Oriented Design in Java"],
    ["225", "Data Structures and Programming"],
    ["272", "Web I — Client-side Development"],
    ["276", "Intro to Software Engineering"],
    ["354", "Database Systems I"],
];

const experience = [
    {
        title: "Computer Science Tutor",
        date: "Sep 2025 – Present",
        subtitle: "Computer Science Department, SFU · Burnaby, BC",
        bullets: [
            "Helped 200+ first-year students work through programming assignments and algorithms during four weekly tutoring hours.",
            "Wrote Python and C/C++ notes for each session to show students how to break down problems and debug them step by step.",
            "Typically tutored 2–3 students per session, rising to 3–4 during midterms and finals.",
            "Explained recursion, complexity analysis and memory models to address recurring misconceptions.",
        ],
    },
    {
        title: "Tech Lead · Stoney Creek",
        href: "/stoneycreek",
        date: "Dec 2026 – Present",
        subtitle: "SFU Blueprint · Junior Developer (May 2026)  /  Senior Developer (Oct 2026)  /  Tech Lead (Dec 2026)",
        bullets: [
            "Built the incident details API and an admin panel that brings report photos, maps and activity history together.",
            "Developed public data exports and outbound webhooks, and tightened Supabase access controls.",
        ],
    },
];

const projects = [
    {
        title: "Escape from Windows",
        href: "/xp",
        date: "Feb 2026",
        subtitle: "1st place, XHacks 2026 · Java, React, Spring Boot, SQL",
        bullets: [
            "Built a browser puzzle game with a React frontend and a Spring Boot backend that validates game state and stores it in PostgreSQL.",
            "Implemented a deterministic puzzle engine with procedural content generation in Python and used Spring Data JPA for data access.",
            "Designed a Windows XP–inspired interface with TypeScript, Tailwind CSS, TanStack Query and Zustand.",
        ],
    },
    {
        title: "Quizzz",
        href: "/quizzz",
        date: "Jan 2026",
        subtitle: "Full-stack project · Next.js, TypeScript, PostgreSQL",
        bullets: [
            "Built the original platform with React and FastAPI to turn Word documents into interactive multiple-choice practice sessions.",
            "Cut manual setup time by 90% with automated parsing in python-docx and schema validation.",
            "Supported concurrent sessions with asynchronous SQLAlchemy, asyncpg, multipart uploads and a REST API.",
            "Later rebuilt Quizzz in Next.js and TypeScript with Drizzle, resumable sessions and question revisions that preserve past attempts.",
        ],
    },
    {
        title: "Pathfinder",
        href: "/pathfinder",
        date: "Oct 2025",
        subtitle: "StormHacks 2025 · Python, React, FastAPI, SQLite",
        bullets: [
            "Built a travel planner that converts natural-language requests into itineraries and saves them in SQLite.",
            "Implemented OAuth2, JWT authorization and bcrypt password hashing to manage sessions and usage limits.",
            "Connected Gemini with Google Maps Directions, Geocoding and Places APIs. Used Docker Compose to run the services together.",
        ],
    },
    {
        title: "Novel to Audio",
        href: "/novel-to-audio",
        date: "Jul – Aug 2025",
        subtitle: "Automation · Python, Gemini API, Google Cloud Text-to-Speech",
        bullets: [
            "Automated the conversion of multi-chapter web novels into separate audiobook files.",
            "Used Beautiful Soup and Gemini to clean and split text before sending it to Google Cloud Text-to-Speech.",
            "Tracked long-running batches with tqdm and Google Cloud Monitoring.",
        ],
    },
];

const skills = [
    ["Programming languages", "Python, Java, TypeScript, JavaScript, C/C++, SQL"],
    ["Developer tools", "FastAPI, Flask, Spring Boot, React, Node.js, Tailwind CSS, generative AI APIs, Google Cloud APIs"],
    ["Web development", "Docker, PostgreSQL, AWS (learning), Git, Vercel, REST APIs, Nginx"],
];

type Entry = { title: string; href?: string; date: string; subtitle: string; bullets?: string[] };

function EntryBlock({ title, date, subtitle, href, bullets }: Entry) {
    return (
        <article>
            <div className="cv-line">
                <h3>{href ? <Link href={href}>{title} <ArrowUpRight size={19}/></Link> : title}</h3>
                <span className="mono">{date}</span>
            </div>
            <p>{subtitle}</p>
            {bullets && <ul>{bullets.map(line => <li key={line}>{line}</li>)}</ul>}
        </article>
    );
}

export default function Resume() {
    return (
        <main className="wrap cv">
            <header>
                <div className="cv-line">
                    <p className="mono status">Resume</p>
                    <a href="/JH_resume_main.pdf" download className="inkButton">Download PDF <Download size={17}/></a>
                </div>
                <h1>James Hoang<span>.</span></h1>
                <address>
                    <a href="mailto:qmh1@sfu.ca">qmh1@sfu.ca</a>
                    <a href="https://www.linkedin.com/in/jameshoang06/">LinkedIn ↗</a>
                    <a href="https://github.com/James-hg">GitHub ↗</a>
                    <a href="https://www.jameshoang.com/">jameshoang.com ↗</a>
                </address>
            </header>
            <section>
                <h2>Education</h2>
                <div>
                    <EntryBlock title="Simon Fraser University" date="Sep 2024 – May 2028 (expected)" subtitle="Bachelor of Science, Computing Science"/>
                    <h4 className="mono">Related coursework</h4>
                    <dl>{courses.map(([id, name]) =>
                        <div key={id}><dt className="mono">CMPT {id}</dt><dd>{name}</dd></div>
                    )}</dl>
                </div>
            </section>
            <section>
                <h2>Experience</h2>
                <div>{experience.map(entry => <EntryBlock key={entry.title} {...entry}/>)}</div>
            </section>
            <section>
                <h2>Projects</h2>
                <div>{projects.map(entry => <EntryBlock key={entry.href} {...entry}/>)}</div>
            </section>
            <section>
                <h2>Skills</h2>
                <dl>{skills.map(([name, list]) =>
                    <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
                )}</dl>
            </section>
        </main>
    );
}
