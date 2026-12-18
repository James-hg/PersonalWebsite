"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Eye, MoveUpRight } from "lucide-react";

import { projects } from "@/lib/work";
import FirstPlace from "@/components/first-place";
import InProgress from "@/components/sections/in-progress";

const interests = {
    All: "I build tools I wish I had, games I want to play and projects that start with a question from class.",
    Apps: "I love turning everyday chores, like making practice quizzes, into apps that give me time back.",
    Systems:
        "I like digging into what happens behind the scenes, from a slow sort to a batch of audiobook chapters.",
    Games: "I’ve always loved making games. My favourite part is seeing someone solve a puzzle in a way I never expected.",
    Hackathons:
        "I love the rush of building something with a team and getting it working just in time for the demo.",
    School: "These are a few projects I made at SFU, from testing game mechanics to measuring how code runs.",
};

type Category = keyof typeof interests;

function Cover({ project }: { project: (typeof projects)[number] }) {
    const Icon = project.icon;
    return (
        <div className={`cover ${project.id}`} aria-hidden="true">
            {project.id === "quizzz" && (
                <strong>
                    Quizzz<span>✳</span>
                </strong>
            )}
            {project.id === "pathfinder" && (
                <>
                    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice">
                        {Array.from({ length: 32 }, (_, i) => (
                            <path
                                key={i}
                                fill="none"
                                stroke="currentColor"
                                strokeOpacity=".34"
                                d="M-40 250Q-30 90 90 70T240 5T440-80"
                                transform={`translate(${i * 6 - 70} ${i * 10 - 70})`}
                            />
                        ))}
                    </svg>
                    <strong>
                        <MoveUpRight />
                        Pathfinder
                    </strong>
                </>
            )}
            {project.id === "xp" && (
                <div className="window">
                    <div>
                        Escape.exe <span>×</span>
                    </div>
                    <b>
                        Escape from
                        <br />
                        Windows
                    </b>
                    <svg viewBox="0 0 32 40">
                        <path
                            d="M2 2v32l8-8 6 13 7-4-6-12h12Z"
                            fill="white"
                            stroke="black"
                            strokeWidth="2"
                        />
                    </svg>
                </div>
            )}
            {Icon && (
                <div className="emblem">
                    <Icon strokeWidth={1.6} />
                    <b>{project.name}</b>
                </div>
            )}
        </div>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState<Category>("All");
    const visible = projects.filter((p) => filter === "All" || p.groups.includes(filter));
    return (
        <>
            <section className="work wrap" id="work">
                <div className="workHead">
                    <h2>
                        Selected work
                        <sup className="mono" aria-live="polite">
                            ({String(visible.length).padStart(2, "0")})
                        </sup>
                    </h2>
                    <div className="filters" role="group" aria-label="Filter projects">
                        {(Object.keys(interests) as Category[]).map((name) => (
                            <button
                                key={name}
                                aria-pressed={filter === name}
                                onClick={() => setFilter(name)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="workNote">
                    <p aria-live="polite">{interests[filter]}</p>
                    <a className="jump mono" href="#in-progress">
                        See what I’m building ↓
                    </a>
                </div>
                <div className="gallery">
                    {visible.map((project) => (
                        <article key={project.id} className="tile">
                            <Link href={`/${project.id}`} className="project">
                                <Cover project={project} />
                                {project.id === "xp" && <FirstPlace />}
                                <h3>
                                    {project.name}
                                    <ArrowUpRight />
                                </h3>
                                <p>{project.summary}</p>
                                <small className="mono">{project.stack}</small>
                            </Link>
                            <button
                                className="peek"
                                aria-label={`Preview ${project.name}`}
                                onClick={() =>
                                    window.dispatchEvent(
                                        new CustomEvent("portfolio", { detail: project.id }),
                                    )
                                }
                            >
                                <Eye size={17} /> Preview
                            </button>
                        </article>
                    ))}
                </div>
            </section>
            <InProgress />
        </>
    );
}
