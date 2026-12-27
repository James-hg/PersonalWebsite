import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("stoneycreek");
import { Architecture } from "@/components/lab";
import CaseStudy from "@/components/case-study";



export default function StoneyCreek() {
    return (
        <CaseStudy title="Stoney Creek" label="SFU Blueprint · Tech Lead"
            intro="I lead the technical work on a platform that helps the Stoney Creek team review incident reports, see where they happened and follow what changed."
            links={[["Visit Stoney Creek", "https://stoneycreek.onrender.com/"], ["View code", "https://github.com/SFU-Blueprint/StoneyCreek"]]}>
            <Architecture name="creek"/>
            <section>
                <h2>My path</h2>
                <p>Stoney Creek was my first time building software with a team. I joined SFU Blueprint as a Junior Developer in May 2026, became a Senior Developer in October 2026 and took on the Tech Lead role in December 2026.</p>
            </section>
            <section>
                <h2>My contributions</h2>
                <h3>Investigating an incident</h3>
                <p>I built the endpoint for retrieving an individual incident and the admin panel that displays it. Reviewers can look at the photos and the location on a map alongside the report.</p>
                <h3>Controlling access and sharing data</h3>
                <p>I worked on the shared Supabase client utilities and tightened database access. I also built a public data API, downloadable exports and outbound webhooks so other tools can consume updates.</p>
                <h3>Following the history of a report</h3>
                <p>I added an audit trail API and a History tab to the incident panel. A reviewer can trace earlier changes without leaving the report they’re investigating.</p>
            </section>
        </CaseStudy>
    );
}
