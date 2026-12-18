"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Command, Folder, Terminal, X, FileText, Coffee, User, Cloud } from "lucide-react";
import { pages, portfolioProjects as projects } from "@/lib/work";
import { useKeyboard } from "./use-keyboard";
import { drawMove, SkySwitch } from "./sky-switch";
import ProjectPreview from "./project-preview";

const desktop = [
    { label: "Projects", icon: Folder, action: "folder" },
    { label: "About.txt", icon: User, action: "/#about" },
    { label: "Resume", icon: FileText, action: "/resume" },
    { label: "Cloud Lab", icon: Cloud, action: "/#cloud" },
    { label: "Neovim", icon: Terminal, action: "guide" },
    { label: "Coffee", icon: Coffee, action: "coffee" },
];

export default function Workspace() {
    const router = useRouter();
    const path = usePathname();
    const dialog = useRef<HTMLDialogElement>(null);
    const [panel, setPanel] = useState("");
    const moves = useRef<ReturnType<typeof drawMove>[]>([]);
    const [move, setMove] = useState<ReturnType<typeof drawMove>>();
    const [skin, setSkin] = useState(0);
    const [dark, setDark] = useState(false);
    const [query, setQuery] = useState("");
    const [index, setIndex] = useState(0);
    const [buffers, setBuffers] = useState(["/"]);
    const destination = useRef("");
    const [vim, setVim] = useState(false);
    const project = projects.find((p) => p.id === panel);
    const picker = ["search", "tree", "buffers", "commands"].includes(panel);
    const list =
        panel === "buffers"
            ? buffers.map((url) => [pages.find((p) => p[1] === url)?.[0] || url, url])
            : pages;
    const commands =
        panel === "search" && !vim
            ? [
                  ["Open desktop", "desktop"],
                  ["Neovim mode", "guide"],
                  ["Change theme", "theme"],
              ]
            : [];
    const ex = [
        [":q", "exit"],
        [":bn", "next"],
        [":bp", "previous"],
        [":ls", "buffers"],
        [":Dashboard", "desktop"],
        [":Shortcuts", "guide"],
        [":coffee", "coffee"],
    ];
    const results = (panel === "commands" ? ex : [...commands, ...list]).filter((row) =>
        row.join(" ").toLowerCase().includes(query.toLowerCase()),
    );

    function open(next: string) {
        setPanel(next);
        setQuery("");
        setIndex(0);
    }
    function theme() {
        const html = document.documentElement;
        if (html.classList.contains("sky-change")) return;
        const next = !html.classList.contains("dark");
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setMove(drawMove(moves.current, move));
            setSkin((skin + 1 + Math.floor(Math.random() * 3)) % 4);
            html.classList.add("sky-change");
            window.setTimeout(() => html.classList.remove("sky-change"), 1560);
        }
        html.classList.toggle("dark", next);
        setDark(next);
        try {
            localStorage.setItem("jh-theme", next ? "dark" : "light");
        } catch {}
    }
    function select(action: string) {
        if (action === "exit") {
            open("");
            setVim(false);
        } else if (action === "next" || action === "previous") {
            const i = Math.max(0, buffers.indexOf(path));
            select(buffers[(i + (action === "next" ? 1 : -1) + buffers.length) % buffers.length]);
        } else if (action === "theme") {
            theme();
            open("");
        } else if (action.startsWith("/")) {
            open("");
            const [route, hash] = action.split("#");
            if (vim && path === route && hash) {
                window.history.pushState(null, "", action);
                destination.current = hash;
            } else router.push(action);
        } else open(action);
    }

    useEffect(() => {
        setDark(document.documentElement.classList.contains("dark"));
        const launch = (event: Event) => open((event as CustomEvent<string>).detail);
        window.addEventListener("portfolio", launch);
        return () => window.removeEventListener("portfolio", launch);
    }, []);
    useEffect(() => {
        setBuffers((old) => (old.includes(path) ? old : [...old, path]));
        open("");
    }, [path]);
    useEffect(() => {
        const box = dialog.current!;
        if (!panel) {
            box.close();
            return;
        }
        if (!box.open) box.showModal();
        box.scrollTop = 0;
        (
            box.querySelector("input") ||
            box.querySelector<HTMLElement>(".desktopIcons button, .files button, .manual button") ||
            box
        ).focus({ preventScroll: true });
    }, [panel]);
    useEffect(() => {
        const row = dialog.current?.querySelector<HTMLElement>("[aria-current=true]");
        if (panel === "tree") row?.focus({ preventScroll: true });
        row?.scrollIntoView({ block: "nearest" });
    }, [index, query, panel]);
    const status = useKeyboard({
        destination,
        vim,
        setVim,
        open,
        panel,
        path,
        buffers,
        select,
        picker,
        results,
        index,
        setIndex,
    });

    return (
        <>
            <SkySwitch move={move ?? "kick"} skin={skin} dark={dark} toggle={theme} />
            <div className="tools">
                <button
                    aria-label="Neovim keyboard mode"
                    title="Neovim mode · V"
                    aria-pressed={vim}
                    onClick={() => open("guide")}
                >
                    <Terminal />
                </button>
                <button
                    aria-label="Find pages and commands"
                    title="Find pages · ⌘ K"
                    onClick={() => open("search")}
                >
                    <Command />
                </button>
            </div>
            {vim && (
                <div className="vimbar">
                    <b>{status.startsWith("INSERT") ? "INSERT" : "NORMAL"}</b>
                    <span>{status.startsWith("INSERT") ? "Esc for normal" : status || path}</span>
                    <span>j/k move · Enter open · ? help · Esc exit</span>
                </div>
            )}
            <dialog
                className="desk"
                ref={dialog}
                aria-label="Portfolio desktop"
                onCancel={(e) => {
                    e.preventDefault();
                    open("");
                }}
            >
                <div className="bar">
                    <span>
                        JH / {project?.name || panel}
                        {vim && " · Esc exit"}
                    </span>
                    {!vim && (
                        <button aria-label="Close" onClick={() => open("")}>
                            <X size={19} />
                        </button>
                    )}
                </div>
                {panel === "desktop" && (
                    <>
                        <div className="desktopIcons">
                            {desktop.map(({ label, icon: Icon, action }) => (
                                <button key={label} onClick={() => select(action)}>
                                    <Icon />
                                    {label}
                                </button>
                            ))}
                        </div>
                        <div className="dock">
                            <span>James Hoang · Vancouver</span>
                            <button onClick={() => open("search")}>Find ⌘ K</button>
                        </div>
                    </>
                )}
                {panel === "folder" && (
                    <div className="files">
                        <button onClick={() => open("desktop")}>↑ Desktop</button>
                        {projects.map((p) => (
                            <button key={p.id} onClick={() => open(p.id)}>
                                {p.name}
                            </button>
                        ))}
                    </div>
                )}
                {panel === "coffee" && (
                    <div className="manual">
                        <Coffee size={56} />
                        <h2>+1 espresso</h2>
                        <p>Build succeeded. Sleep schedule failed.</p>
                        <button onClick={() => open("desktop")}>Back to desktop</button>
                    </div>
                )}
                {project && <ProjectPreview project={project} select={select} />}
                {picker && (
                    <>
                        {vim && (
                            <p className="pickerHint">
                                {panel === "tree"
                                    ? "j / k move · Enter open · q close"
                                    : "↑ ↓ select · Enter open · Ctrl [ cancel"}{" "}
                                · Esc exit
                            </p>
                        )}
                        {panel !== "tree" && (
                            <input
                                aria-label="Find a page"
                                placeholder={
                                    panel === "commands" ? ":command" : "Search pages and projects…"
                                }
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    setIndex(0);
                                }}
                            />
                        )}
                        <div className="files">
                            {results.map(([name, url], i) => (
                                <button key={url} aria-current={i === index} onClick={() => select(url)}>
                                    <span>{name}</span>
                                    <small>{url}</small>
                                </button>
                            ))}
                            {!results.length && <p>No matches. Try another name.</p>}
                        </div>
                    </>
                )}
                {panel === "guide" && (
                    <div className="manual">
                        <h2>Neovim mode</h2>
                        {!vim && (
                            <p>
                                Press <kbd>V</kbd> to start, then <kbd>Space e</kbd> to open the page
                                explorer. This turns off mouse and touch navigation until you press{" "}
                                <kbd>Esc</kbd>.
                            </p>
                        )}
                        <dl>
                            {[
                                ["j / k", "Next or previous link or control"],
                                ["Enter / l", "Activate selection"],
                                ["h", "Go back"],
                                ["Space e", "Toggle page explorer"],
                                ["Space sf / /", "Find a page"],
                                ["Space sb", "Search open pages"],
                                ["Tab / Shift Tab", "Next or previous open page"],
                                ["Ctrl j / k", "Scroll one line at the centre"],
                                ["J / K", "Scroll half a page"],
                                ["H / M / L", "Select near top, middle or bottom"],
                                ["gg / G", "First or last control"],
                                ["i", "Edit a field, Esc to leave it"],
                                [":", "Commands · :q, :bn, :bp, :ls, :Dashboard"],
                                ["? / Space ?", "Toggle this guide"],
                                ["Esc / Space q", "Exit mode (q closes panels)"],
                            ].map(([k, v]) => (
                                <div key={k}>
                                    <dt>{k}</dt>
                                    <dd>{v}</dd>
                                </div>
                            ))}
                        </dl>
                        {vim && <p>Press ? to return. Esc exits keyboard mode.</p>}
                    </div>
                )}
            </dialog>
        </>
    );
}
