import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("smart-habit");
import CaseStudy from "@/components/case-study";
import { CalendarPreview } from "@/components/previews";



export default function SmartHabit() {
    return (
        <CaseStudy title="GetShitDone" label="In development · Calendar foundation"
            intro="If a new meeting lands on top of your study time, where should that study session go? I’m designing a calendar that helps you make that decision."
            links={[["View code", "https://github.com/James-hg/GetShitDone"]]}
            teaser="The web and API foundations are running. Accounts are the current milestone; event editing, recurrence and adaptive scheduling come later.">
            <p className="mono">Previously Smart Habit · Illustrative calendar preview</p>
            <CalendarPreview/>
            <section>
                <h2>Start with the day</h2>
                <p>Today opens with your commitments. A weekly view gives you room to move a class, edit a recurring event or check a deadline. I want the same calendar to work in a browser and as an installable web app.</p>
                <h3>What comes next</h3>
                <p>The longer-term plan is to turn goals into flexible activities, protect sleep and use focus timers for study sessions. You’ll be able to change the plan yourself.</p>
                <h3>Behind the calendar</h3>
                <p>The foundation pairs a Java Spring Boot API with a Next.js frontend and PostgreSQL. The architecture separates identity, preferences, calendar, feed and onboarding into modules. Calendar rules will preserve local time and its time zone so recurring events can follow the intended wall-clock time. Adaptive scheduling is a later milestone.</p>
            </section>
        </CaseStudy>
    );
}
