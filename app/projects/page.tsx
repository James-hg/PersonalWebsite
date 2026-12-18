import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("projects");
import Projects from "@/components/sections/projects";

export default function ProjectsPage() {
    return <Projects />;
}
