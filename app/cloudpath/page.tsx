import CaseStudy from "@/components/case-study";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("cloudpath");

export default function CloudPath() {
    return (
        <CaseStudy title="CloudPath" label="Mac application · AWS study companion"
            intro="I wanted one place to learn AWS, plan study time and keep track of what I understood. CloudPath brings lessons, practice, notes and a calendar into a local Mac app."
            links={[["View code", "https://github.com/James-hg/CloudPath"]]}>
            <p className="mono projectStack">React · TypeScript · Spring Boot · SQLite · Tauri</p>
            <div className="projectChapters">
                <section>
                    <p className="mono chapterNumber">01</p>
                    <h2>A study plan you can move around</h2>
                    <p>The course spans 48 lessons across 16 weeks, from cloud fundamentals to application design and exam review. A calendar lets me schedule a lesson, drag or resize a study block, and log the minutes I actually studied. Completing a lesson and recording time are separate actions.</p>
                    <p>Markdown notes sit beside each lesson, with a split preview, pinned favorites and file export. A timer and weekly goal connect individual sessions to longer-term progress.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">02</p>
                    <h2>Practise before opening a cloud account</h2>
                    <p>Practice includes original questions, mistake review, spaced flashcards and timed mock exams. Local labs explore IAM policy decisions, subnets, broken connections, uptime and cost estimates. They are simplified learning models; they require no AWS credentials and provision no resources.</p>
                    <p>A searchable service reference and linked learning materials help me connect the exercises to the wider platform. The app supports my learning; it does not represent a deployed AWS workload.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">03</p>
                    <h2>One workspace on this Mac</h2>
                    <p>A Tauri shell starts or reuses a local Spring Boot service. The React interface is also available in a browser while that service runs. Both share a SQLite workspace containing progress, notes and calendar sessions.</p>
                    <p>Revision checks protect against stale saves. The client merges changes from different windows and preserves both versions of a conflicting note. Daily snapshots, restore controls and file backups support recovery. Lesson content and the study tools work offline; external resources need internet.</p>
                </section>
            </div>
        </CaseStudy>
    );
}
