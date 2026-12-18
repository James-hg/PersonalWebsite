"use client";

import { useEffect, useState } from "react";

type Feed = { dates: string[]; recent: { url: string; repo: string; title: string }[] };

export default function Activity() {
    const [feed, setFeed] = useState<Feed | null>();
    useEffect(() => {
        const abort = new AbortController();
        fetch("/api/activity", { signal: abort.signal })
            .then((res) => (res.ok ? res.json() : null))
            .then(setFeed)
            .catch(() => {
                if (!abort.signal.aborted) setFeed(null);
            });
        return () => abort.abort();
    }, []);
    return (
        <section className="journal wrap" id="activity">
            <h2>GitHub activity</h2>
            {feed ? (
                <>
                    <p>Public commits over the past five weeks · Up to 100 recent commits, in UTC</p>
                    <div className="calendarGrid">
                        {Array.from({ length: 35 }, (_, i) => {
                            const day = new Date(Date.now() - (34 - i) * 86400000)
                                .toISOString()
                                .slice(0, 10);
                            const count = feed.dates.filter((d) => d === day).length;
                            return (
                                <span
                                    key={day}
                                    title={day + " · " + count + " commits"}
                                    data-count={Math.min(count, 3)}
                                >
                                    <span className="sr-only">
                                        {day}, {count} commits
                                    </span>
                                </span>
                            );
                        })}
                    </div>
                    {feed.recent.map((commit) => (
                        <a className="commit" key={commit.url} href={commit.url}>
                            <small>{commit.repo}</small> {commit.title}
                        </a>
                    ))}
                    {!feed.recent.length && <p>No public commits in this period.</p>}
                </>
            ) : (
                <p>
                    {feed === null ? "The live feed is unavailable right now." : "Loading public commits…"}
                </p>
            )}
            <a href="https://github.com/James-hg">View GitHub profile ↗</a>
        </section>
    );
}
