import CaseStudy from "@/components/case-study";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("shipyard");

export default function Project() {
    return (
        <CaseStudy title="Shipyard" label="Concept · Developer tools"
            intro="A workspace idea for keeping project plans, progress and development handoffs in one place—especially when AI agents join the team."
            links={[["View code", "https://github.com/James-hg/Shipyard"]]}>
            <p className="mono projectStack">Product planning · MCP integration concept</p>
            <div className="projectChapters">
                <section>
                    <p className="mono chapterNumber">01</p>
                    <h2>The handoff problem</h2>
                    <p>A project can accumulate ideas, roadmaps and implementation notes across many conversations. Shipyard is an exploration of how a shared workspace could keep those decisions connected to the work they describe.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">02</p>
                    <h2>A proposed home for project context</h2>
                    <p>The concept combines centralized progress tracking, ideas, roadmaps and development handoffs. MCP integration is a proposed way for agents to work with that context.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">03</p>
                    <h2>Where it stands</h2>
                    <p>The repository currently contains the concept README and project scaffolding. There is no implemented application or MCP server yet. Defining the first workflow and its data model comes next.</p>
                </section>
            </div>
        </CaseStudy>
    );
}
