import type { Metadata } from "next";
import { projects } from "./work";

export const pagesForSharing: Record<string, [string, string]> = {
    acoustictor: ["Acoustictor", "A guitar workspace exploring playable arrangements and tablature. In development."],
    shipyard: ["Shipyard", "A workspace concept for project context, roadmaps and agent handoffs."],
    "coop-desk": ["Co-op Desk", "A local workspace for preparing application documents and tracking submissions."],
    home: ["James Hoang", "Computing Science at SFU. Backend development, cloud computing and games."],
    projects: ["Selected work", "Explore my apps, systems, hackathons and games."],
    resume: ["Resume", "My education, experience, projects and technical skills."],
    contact: ["Contact", "Get in touch about software engineering, co-ops or collaboration."],
    about: ["About me", "From early coding projects to Tech Lead at SFU Blueprint."],
    skills: ["Skills", "The tools I use for backend systems, web development and cloud computing."],
    bukicuti: ["BuKiCuTi", "Try a sample shift in a small business simulation."],
    "getshitdone": ["GetShitDone", "A calendar foundation for tasks, habits and adaptive schedules. In development."],
};
for (const project of projects) pagesForSharing[project.id] = [project.name, project.summary];

export function pageMeta(id: string): Metadata {
    const [name, description] = pagesForSharing[id];
    const title = id === "home" ? "James Hoang — Software Developer" : name + " · James Hoang";
    const images = ["/share/" + id];
    return {
        title,
        description,
        openGraph: { title, description, images, type: "website" },
        twitter: { card: "summary_large_image", title, description, images },
    };
}
