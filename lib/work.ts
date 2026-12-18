import { AudioLines, ChartNoAxesCombined, ChartCandlestick, Ghost, Shield, Waves } from "lucide-react";

export const projects = [
    {
        id: "stoneycreek",
        name: "Stoney Creek",
        groups: ["Apps"],
        stack: "Tech Lead · SFU Blueprint",
        summary: "Help a team investigate incident reports and track changes from submission to review.",
        icon: Waves,
    },
    {
        id: "quizzz",
        name: "Quizzz",
        groups: ["Apps"],
        stack: "Next.js · TypeScript · PostgreSQL",
        summary: "Turn a Word document into a study plan and pick up where you left off.",
    },
    {
        id: "pathfinder",
        name: "Pathfinder",
        groups: ["Apps", "Hackathons"],
        stack: "React · FastAPI · SQLite",
        summary: "Build a day-by-day itinerary from a trip idea.",
    },
    {
        id: "xp",
        name: "Escape from Windows",
        groups: ["Games", "Hackathons"],
        stack: "Spring Boot · React · Python",
        summary: "Solve puzzles inside a nostalgic desktop.",
    },
    {
        id: "novel-to-audio",
        name: "Novel to Audio",
        groups: ["Systems"],
        stack: "Python · Beautiful Soup · pydub",
        summary: "Automate audiobook production, chapter by chapter.",
        icon: AudioLines,
    },
    {
        id: "mountfinance",
        name: "Mountain Finance",
        groups: ["Apps", "Hackathons"],
        stack: "FastAPI · React · PostgreSQL",
        summary: "Track spending and manage personal finances.",
        icon: ChartCandlestick,
    },
    {
        id: "red-corridor",
        name: "Red Corridor",
        groups: ["Games", "School"],
        stack: "Java · JavaFX · Maven",
        summary: "Sneak through a maze and avoid detection.",
        icon: Ghost,
    },
    {
        id: "cmpt295",
        name: "Insertion Sort Analyzer",
        groups: ["Systems", "School"],
        stack: "C++ · Assembly · Valgrind",
        summary: "Measure how compiler settings and memory access affect sorting speed.",
        icon: ChartNoAxesCombined,
    },
    {
        id: "iat210",
        name: "Guard Duty",
        groups: ["Games", "School"],
        stack: "Game design · Playtesting",
        summary: "Explore strategy in a turn-based board game.",
        icon: Shield,
    },
];

export const upcoming = [
    {
        id: "smart-habit",
        name: "Smart Habit",
        stack: "Calendar design · Interactive preview",
        summary: "A calendar that makes room for habits when the rest of your day changes.",
    },
    {
        id: "bukicuti",
        name: "Bukicuti",
        stack: "Browser game · Interactive preview",
        summary: "A business simulation about the hours, money and knowledge behind a small shop.",
    },
];
export const portfolioProjects = [...projects, ...upcoming];

export const pages = [
    ["Home", "/"],
    ["Selected work", "/#work"],
    ["Experience", "/#experience"],
    ["About", "/#about"],
    ["Beyond the keyboard", "/#beyond"],
    ["Cloud Lab", "/#cloud"],
    ["GitHub activity", "/#activity"],
    ["Projects", "/projects"],
    ["In progress", "/#in-progress"],
    ["Resume", "/resume"],
    ["Skills", "/skills"],
    ["Contact", "/contact"],
    ...portfolioProjects.map(({ name, id }) => [name, "/" + id]),
];
