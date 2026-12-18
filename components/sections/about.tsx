"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CloudLab } from "@/components/lab";
import Activity from "@/components/activity";

export default function About() {
    return (
        <>
            <section className="wrap journal" id="experience">
                <h2>Experience</h2>
                <ol className="timeline">
                    <li>
                        <small className="mono">Dec 2026 – Present · SFU Blueprint</small>
                        <h3>
                            <Link href="/stoneycreek">
                                Tech Lead · Stoney Creek <ArrowUpRight />
                            </Link>
                        </h3>
                        <p>
                            I lead technical work on the platform our team builds to help Stoney Creek
                            review and track incident reports.
                        </p>
                    </li>
                    <li>
                        <small className="mono">Oct 2026 – Dec 2026 · SFU Blueprint</small>
                        <h3>Senior Developer · Stoney Creek</h3>
                        <p>
                            I built the report history feature and worked on the public data API,
                            exports and webhooks.
                        </p>
                    </li>
                    <li>
                        <small className="mono">May 2026 – Oct 2026 · SFU Blueprint</small>
                        <h3>Junior Developer · Stoney Creek</h3>
                        <p>
                            Stoney Creek was my first team project. I helped connect the app to Supabase
                            and built a panel where reviewers can see incident photos and locations together.
                        </p>
                    </li>
                    <li>
                        <small className="mono">Sep 2025 – Present · SFU</small>
                        <h3>Computer Science Tutor</h3>
                        <p>
                            I’ve helped 200+ first-year students tackle Python and C++ assignments, from
                            tracing recursive calls to tracking down memory bugs.
                        </p>
                    </li>
                </ol>
            </section>
            <CloudLab />
            <section className="wrap journal" id="about">
                <h2>About me</h2>
                <p>
                    I started coding in grade eight and built my first full project in grade eleven. Now I
                    study Computing Science at Simon Fraser University. Between tutoring and leading Stoney
                    Creek, I’ve come to enjoy explaining how a system works as much as building it.
                </p>
                <Link href="/skills">
                    Explore my skills <ArrowUpRight size={18} />
                </Link>
            </section>
            <section className="wrap journal" id="beyond">
                <h2>Beyond the keyboard</h2>
                <div className="interests">
                    <div>
                        <h3>Sports</h3>
                        <p>My top five are badminton, tennis, soccer, billiards and table tennis.</p>
                        <details>
                            <summary>What I play with</summary>
                            <ul className="rackets">
                                <li>
                                    <b>Badminton</b> Yonex Astrox 77 · Blue
                                </li>
                                <li>
                                    <b>Tennis</b> Pro Staff Team · Black
                                </li>
                                <li>
                                    <b>Table tennis</b> Timo 2000
                                </li>
                            </ul>
                        </details>
                    </div>
                    <div>
                        <h3>Games</h3>
                        <p>
                            When I’m playing instead of building, my favourites are PUBG, CS:GO and
                            Valorant.
                        </p>
                    </div>
                    <div>
                        <h3>Cooking</h3>
                        <p>I love cooking, too. The kitchen is one of my favourite places to take a break from the screen.</p>
                    </div>
                    <div>
                        <h3>My Neovim setup</h3>
                        <p>
                            On my Mac I use Neovim with a Space leader, Telescope, NvimTree and custom
                            scrolling that keeps the cursor centred.
                        </p>
                        <button
                            onClick={() =>
                                window.dispatchEvent(new CustomEvent("portfolio", { detail: "guide" }))
                            }
                        >
                            Try keyboard mode →
                        </button>
                        <a href="https://github.com/James-hg/nvim-setup">View my config ↗</a>
                    </div>
                </div>
            </section>
            <Activity />
        </>
    );
}
