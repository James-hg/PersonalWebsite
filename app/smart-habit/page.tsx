import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("smart-habit");
import CaseStudy from "@/components/case-study";
import { CalendarPreview } from "@/components/previews";



export default function SmartHabit() {
    return (
        <CaseStudy title="Smart Habit" label="In progress · Calendar design"
            intro="If a new meeting lands on top of your study time, where should that study session go? I’m designing a calendar that helps you make that decision."
            teaser="The first milestone is a working calendar on desktop and iPhone. I’ll share it here when it’s ready to try.">
            <CalendarPreview/>
            <section>
                <h2>Start with the day</h2>
                <p>Today opens with your commitments. A weekly view gives you room to move a class, edit a recurring event or check a deadline. I want the same calendar to work in a browser and as an installable web app.</p>
                <h3>What comes next</h3>
                <p>The longer-term plan is to turn goals into flexible activities, protect sleep and use focus timers for study sessions. You’ll be able to change the plan yourself.</p>
                <h3>Behind the calendar</h3>
                <p>I’m planning a Java Spring Boot backend with PostgreSQL. Once the calendar works, a separate Java worker will look for time slots that fit your commitments and deadlines.</p>
            </section>
        </CaseStudy>
    );
}
