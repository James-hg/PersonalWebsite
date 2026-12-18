"use client";
import { upcoming } from "@/lib/work";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Store, Eye } from "lucide-react";

export default function InProgress() {
    return (
        <section id="in-progress" className="work wrap">
            <div className="workHead">
                <h2>
                    In progress<sup className="mono">(02)</sup>
                </h2>
                <p className="mono">Preview the concepts</p>
            </div>
            <div className="gallery upcoming">
                {upcoming.map((project) => (
                    <article className="tile" key={project.id}>
                        <Link href={"/" + project.id} className="project">
                            <div
                                className={
                                    project.id === "smart-habit" ? "cover habitArt" : "cover shopArt"
                                }
                                aria-hidden="true"
                            >
                                <strong>
                                    {project.id === "smart-habit" ? <CalendarDays /> : <Store />}
                                    {project.name}
                                </strong>
                            </div>
                            <h3>
                                {project.name} <ArrowUpRight />
                            </h3>
                            <p>{project.summary}</p>
                            <small className="mono">{project.stack}</small>
                        </Link>
                        <button
                            className="peek"
                            aria-label={"Preview " + project.name}
                            onClick={() =>
                                window.dispatchEvent(new CustomEvent("portfolio", { detail: project.id }))
                            }
                        >
                            <Eye size={17} /> Preview
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}
