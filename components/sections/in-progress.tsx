"use client";
import { upcoming } from "@/lib/work";
import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";

export default function InProgress() {
    return (
        <section id="in-progress" className="work wrap">
            <div className="workHead">
                <h2>
                    In progress<sup className="mono">({String(upcoming.length).padStart(2, "0")})</sup>
                </h2>
                <p className="mono">On the workbench</p>
            </div>
            <div className="gallery upcoming">
                {upcoming.map((project) => {
                    const Icon = project.icon;
                    return (
                    <article className="tile" key={project.id}>
                        <Link href={"/" + project.id} className="project">
                            <div
                                className={"cover " + project.art}
                                aria-hidden="true"
                            >
                                <strong>
                                    <Icon />
                                    {project.name}
                                </strong>
                            </div>
                            <span className="mono projectStatus">{project.status}</span>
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
                    );
                })}
            </div>
        </section>
    );
}
