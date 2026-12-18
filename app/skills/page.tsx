import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("skills");
import Skills from "@/components/sections/skills";

export default function SkillsPage() {
    return <Skills />;
}
