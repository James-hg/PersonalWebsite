import { NextResponse } from "next/server";

type Commit = {
    sha: string;
    html_url: string;
    repository: { full_name: string; private: boolean };
    commit: { author: { date: string }; message: string };
};

export async function GET() {
    const since = new Date(Date.now() - 34 * 86400000).toISOString().slice(0, 10);
    const query = new URLSearchParams({
        q: "author:James-hg author-date:>=" + since,
        sort: "author-date",
        order: "desc",
        per_page: "100",
    });
    try {
        const res = await fetch("https://api.github.com/search/commits?" + query, {
            headers: { Accept: "application/vnd.github+json" },
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(6500),
        });
        if (!res.ok) throw new Error("Activity unavailable");
        const data = await res.json();
        const commits = (data.items as Commit[]).filter(
            (c) => !c.repository.private && c.html_url.startsWith("https://github.com/"),
        );
        return NextResponse.json(
            {
                dates: commits.map((c) => c.commit.author.date.slice(0, 10)),
                recent: commits
                    .slice(0, 4)
                    .map((c) => ({
                        url: c.html_url,
                        repo: c.repository.full_name,
                        title: c.commit.message.split("\n")[0].slice(0, 110),
                    })),
            },
            { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600" } },
        );
    } catch {
        return NextResponse.json({ error: "Activity unavailable" }, { status: 503 });
    }
}
