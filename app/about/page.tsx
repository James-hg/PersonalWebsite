import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("about");
import About from "@/components/sections/about";

export default function AboutPage() {
    return <About />;
}
