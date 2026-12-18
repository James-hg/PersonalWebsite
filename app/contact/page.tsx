import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("contact");
import Contact from "@/components/sections/contact";

export default function ContactPage() {
    return <Contact />;
}
