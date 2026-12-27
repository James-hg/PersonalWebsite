import CaseStudy from "@/components/case-study";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("coop-desk");

export default function Project() {
    return (
        <CaseStudy title="Co-op Desk" label="Local application · Application workflow"
            intro="A personal workspace for turning job postings into reviewed application packages and keeping track of what has actually been submitted."
            links={[["View code", "https://github.com/James-hg/coop-desk"]]}>
            <p className="mono projectStack">Java desktop · FastAPI · SQLite</p>
            <div className="projectChapters">
                <section>
                    <p className="mono chapterNumber">01</p>
                    <h2>From posting to package</h2>
                    <p>Import postings, organize deadlines and destinations, and prepare role-specific documents for review. The project includes a Java desktop app for Apple Silicon and a local FastAPI web version with SQLite, Playwright and LaTeX.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">02</p>
                    <h2>Make the next action clear</h2>
                    <p>The workflow separates intake, document preparation, review and submission tracking. Each destination gets its own receipt, so an SFU application and a separate employer application can be tracked independently. The desktop and web versions have separate databases.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">03</p>
                    <h2>Try the workflow locally</h2>
                    <p>A fictional-job demo lets me inspect the preparation flow without touching a real application. The web version can export a batch for an external AI assistant and validate the imported response before rendering documents. Browser-assisted uploads and submission detection remain experimental and need supervised verification on the real portal.</p>
                </section>
            </div>
        </CaseStudy>
    );
}
