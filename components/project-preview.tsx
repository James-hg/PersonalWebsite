import { portfolioProjects as projects } from "@/lib/work";
import { Practice, CalendarPreview, ShopPreview } from "./previews";

const highlights: Record<string, string> = {
    frenchmate: "A local JavaFX study companion for French classes: whisper.cpp transcribes, Ollama helps draft notes, and SQLite keeps the lecture library and spaced vocabulary practice on this Mac.",
    cloudpath: "My local AWS study companion: lessons, practice, Markdown notes and a study calendar. React and Spring Boot share a SQLite workspace inside a Tauri Mac app. The labs run locally without provisioning AWS resources.",
    acoustictor: "A guitar tool in development. The current foundation covers musical data, fretboard voicings and notation export; the full studio comes later.",
    shipyard: "A concept for shared project context, roadmaps and agent handoffs. The application and MCP integration are still planned.",
    "coop-desk": "A local Java desktop and FastAPI workspace for reviewed application packages and destination-specific submission tracking.",
    stoneycreek:
        "As Tech Lead, I’ve worked on incident maps, access controls, webhooks and a history of report changes.",
    xp: "1st place at XHacks 2026. A Java server validates puzzles while Python generates content.",
    pathfinder:
        "At StormHacks, we connected Gemini to Maps so a plain-language request could become a route.",
    "novel-to-audio":
        "Leaf brings reading, local writing and narration together in a FastAPI and SQLite library.",
    mountfinance: "A hackathon finance tracker built around a FastAPI backend and PostgreSQL.",
    "red-corridor": "A JavaFX stealth game about timing your moves through a maze.",
    cmpt295: "I used Valgrind to study the effects of memory access and compiler optimizations.",
    iat210: "A turn-based board game developed through playtesting at SFU.",
};

export default function ProjectPreview({
    project,
    select,
}: {
    project: (typeof projects)[number];
    select: (path: string) => void;
}) {
    return (
        <div className="manual">
            <p className="mono">{project.stack}</p>
            <h2>{project.name}</h2>
            <p>{highlights[project.id] || project.summary}</p>
            {project.id === "smart-habit" && <CalendarPreview />}
            {project.id === "bukicuti" && <ShopPreview />}
            {project.id === "quizzz" && <Practice />}
            {project.id === "mountfinance" && (
                <img src="/mountain-login.png" alt="Mountain Finance sign-in screen" />
            )}
            {project.id === "iat210" && (
                <img src="/iat210/images/full-setup-2.png" alt="Guard Duty board and role cards" />
            )}
            <button onClick={() => select("/" + project.id)}>Open project →</button>
            <button onClick={() => select("folder")}>All projects</button>
        </div>
    );
}
