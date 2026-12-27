import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("bukicuti");
import CaseStudy from "@/components/case-study";
import { ShopPreview } from "@/components/previews";



export default function Bukicuti() {
    return (
        <CaseStudy title="BuKiCuTi" label="In progress · Business simulation"
            intro="You inherit Grandpa’s unfinished notebook. It might hold the recipe for a thriving business, but you’ll have to fill in the gaps yourself."
            links={[["View code", "https://github.com/James-hg/BuKiCuTi"]]}
            teaser="The development build supports walking between street and shop, opening the fridge and placing ingredient orders. Deliveries and stock reporting are the next milestones.">
            <ShopPreview/>
            <section>
                <h2>A playable foundation</h2>
                <p>The browser game uses Next.js and PixiJS, with a golden-hour visual direction. Current work connects movement and shop interactions to ingredient ordering and refrigerated stock. This portfolio’s sample shift is a separate illustration of the longer-term game.</p>
                <h2>From street to shop</h2>
                <p>I’m designing a browser game where you explore a town from above, then zoom into your shop and walk around. Open the fridge, check what’s left and decide what you can serve before the next customer arrives.</p>
                <h3>What’s an hour worth?</h3>
                <p>Early on, you trade your time for money. A busy shift pays the bills, but it also means less time to experiment with Grandpa’s recipes. Later, hiring someone to run the counter could buy you time to learn a new skill or open another business.</p>
                <p>This sample shift uses a hotpot shop. The art, prices and rules are illustrative.</p>
            </section>
        </CaseStudy>
    );
}
