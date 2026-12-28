import CaseStudy from "@/components/case-study";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("acoustictor");

export default function Project() {
    return (
        <CaseStudy title="Acoustictor" label="In development · Guitar tools"
            intro="A browser-based guitar workspace for turning chord ideas into playable arrangements. I’m building the foundation first: musical data, fretboard voicings and notation export."
            links={[["View code", "https://github.com/James-hg/Acoustictor"]]}>
            <p className="mono projectStack">React · Vite · TypeScript</p>
            <div className="projectChapters">
                <section>
                    <p className="mono chapterNumber">01</p>
                    <h2>Start with the instrument</h2>
                    <p>The project explores how software can help a guitarist move from a chord progression to an accompaniment they can actually play. The planned studio brings arrangement controls and tablature into the same view.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">02</p>
                    <h2>What exists today</h2>
                    <p>The repository contains a React and Vite app, a TypeScript engine, chord and fretboard modules, and alphaTex export tests. The interface currently demonstrates notation playback; the full studio and arrangement workflow remain in development.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">03</p>
                    <h2>Explainable by design</h2>
                    <p>The architecture keeps an arrangement as structured data and treats notation as an export. Seeded generation and recorded rule origins are design choices intended to make a result reproducible and explainable. Playability checks, phrase planning and listening review are later milestones.</p>
                </section>
            </div>
        </CaseStudy>
    );
}
