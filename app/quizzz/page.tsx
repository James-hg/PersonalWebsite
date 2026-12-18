import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("quizzz");
import { Architecture } from "@/components/lab";
import CaseStudy from "@/components/case-study";
import { Practice } from "@/components/previews";



export default function Quizzz() {
    return (
        <CaseStudy title="Quizzz" label="Study tools · Full-stack"
            intro="I built Quizzz for the gap between classes. Pick a course, choose 5, 10 or 20 minutes, and start a review you can pause and resume."
            links={[["View code", "https://github.com/James-hg/quizzz"], ["Live demo", "https://quizzz.jameshoang.com/"]]}>
            <Practice/>
            <Architecture name="quizzz"/>
            <section>
                <h2>From notes to practice</h2>
                <p>Import questions from a Word document or write your own. The original importer cut my question setup time by 90%. The review screen flags missing answers so you can fix them before publishing a set. During practice you can see feedback immediately, wait until the end or retry a mistake once.</p>
                <h3>Keeping past results accurate</h3>
                <p>What happens if you fix a question after taking a quiz? Each edit creates a revision. Past attempts stay attached to the exact wording and answer choices you saw. The server grades answers and saves your place, even if you reload.</p>
            </section>
            <section>
                <h2>Inside the rebuild</h2>
                <p>I consolidated the React frontend and Python API into a single Next.js application written in TypeScript. Drizzle manages PostgreSQL data and Better Auth handles sign-in and sessions.</p>
                <p>Simple editing commands, like shuffling choices, work without AI and show a preview before saving. Gemini is optional. Exam practice keeps hints out of the session.</p>
                <p>Vitest covers components and state, with integration tests following a student from sign-up through import, corrections and a finished practice session.</p>
            </section>
        </CaseStudy>
    );
}
