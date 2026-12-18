import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Workspace = {
    destination: { current: string };
    vim: boolean;
    panel: string;
    path: string;
    buffers: string[];
    setVim: (active: boolean) => void;
    open: (panel: string) => void;
    picker: boolean;
    results: string[][];
    index: number;
    setIndex: (n: number) => void;
    select: (action: string) => void;
};

function controls() {
    const root = document.querySelector("dialog[open]") || document;
    return Array.from(
        root.querySelectorAll<HTMLElement>(
            "a[href],button:enabled,summary,input:enabled,textarea:enabled,select:enabled,video[controls]",
        ),
    ).filter((el) => el.getClientRects().length && !el.closest("button a, a button, .skip"));
}

function focusSection(hash: string) {
    const section = document.getElementById(hash);
    if (!section) return;
    section.scrollIntoView({ block: "start", behavior: "instant" });
    const target = controls().find(
        (el) => section.contains(el) && el.getBoundingClientRect().top < innerHeight - 55,
    );
    if (!target && !section.hasAttribute("tabindex")) section.tabIndex = -1;
    (target || section).focus({ preventScroll: true });
}

export function useKeyboard({
    destination,
    vim,
    setVim,
    panel,
    open,
    path,
    buffers,
    picker,
    results,
    index,
    setIndex,
    select,
}: Workspace) {
    const router = useRouter();
    const [prefix, setPrefix] = useState("");
    const [editing, setEditing] = useState(false);
    const returnTo = useRef<HTMLElement | null>(null);
    const location = useRef(path);
    const timer = useRef<number | undefined>(undefined);
    useEffect(() => {
        document.documentElement.classList.toggle("keys-only", vim);
        if (!vim) return;
        function block(event: Event) {
            if (event.type === "click" && (event as MouseEvent).detail === 0) return;
            event.preventDefault();
            event.stopImmediatePropagation();
        }
        const events = [
            "pointerdown",
            "mousedown",
            "contextmenu",
            "click",
            "auxclick",
            "wheel",
            "touchstart",
            "touchmove",
        ];
        events.forEach((type) => window.addEventListener(type, block, { capture: true, passive: false }));
        return () => {
            document.documentElement.classList.remove("keys-only");
            events.forEach((type) => window.removeEventListener(type, block, true));
            window.clearTimeout(timer.current);
        };
    }, [vim]);
    useEffect(() => {
        setEditing(false);
        setPrefix("");
        const changed = location.current !== path;
        location.current = path;
        if (!vim) {
            destination.current = "";
            returnTo.current = null;
            return;
        }
        if (panel) return;
        const frame = requestAnimationFrame(() => {
            const requested = destination.current;
            destination.current = "";
            if (requested || (window.location.hash && changed)) {
                const hash = requested || window.location.hash.slice(1);
                if (document.getElementById(hash)) {
                    focusSection(hash);
                    returnTo.current = null;
                    return;
                }
            }
            const previous = returnTo.current;
            returnTo.current = null;
            if (!changed && previous?.isConnected && previous.getClientRects().length) {
                previous.focus({ preventScroll: true });
                return;
            }
            const items = controls();
            const first =
                items.find(
                    (el) =>
                        !el.matches(".skySwitch") &&
                        el.getBoundingClientRect().top >= 0 &&
                        el.getBoundingClientRect().top < innerHeight,
                ) || items[0];
            first?.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(frame);
    }, [vim, path, panel, destination]);

    useEffect(() => {
        function keydown(e: KeyboardEvent) {
            if (e.isComposing || e.defaultPrevented) return;
            const key = e.key;
            const stop = () => {
                e.preventDefault();
                e.stopPropagation();
            };
            if ((e.metaKey || e.ctrlKey) && key.toLowerCase() === "k" && (!vim || e.metaKey)) {
                stop();
                open(panel === "search" ? "" : "search");
                return;
            }
            if (key === "Escape" && (panel || vim)) {
                stop();
                if (editing) {
                    setEditing(false);
                    return;
                }
                open("");
                setVim(false);
                return;
            }
            if (e.metaKey || e.altKey || ["Control", "Shift", "Alt", "Meta"].includes(key)) return;
            const typing =
                e.target instanceof HTMLElement &&
                (e.target.isContentEditable || e.target.matches("input,textarea,select"));
            if (
                !vim &&
                (!panel || panel === "guide" || panel === "desktop") &&
                !typing &&
                key.toLowerCase() === "v" &&
                !e.ctrlKey &&
                !e.repeat
            ) {
                returnTo.current = null;
                if (window.location.hash && window.scrollY > 0)
                    destination.current = window.location.hash.slice(1);
                stop();
                open("");
                setVim(true);
                return;
            }
            if (picker) {
                const tree = panel === "tree";
                if (tree && key === " ") {
                    stop();
                    setPrefix("Space");
                    return;
                }
                if (tree && prefix === "Space" && key === "e") {
                    stop();
                    open("");
                    return;
                }
                if (
                    (key === "Enter" && (vim || !(e.target instanceof HTMLButtonElement))) ||
                    (tree && key === "l")
                ) {
                    stop();
                    if (results[index]) select(results[index][1]);
                    return;
                }
                if (tree && ["q", "h", "-"].includes(key)) {
                    stop();
                    open("");
                    return;
                }
                if (vim && e.ctrlKey && key === "[") {
                    stop();
                    open("");
                    return;
                }
                if (key === "Tab" && !vim) return;
                const down =
                    key === "ArrowDown" ||
                    (key === "Tab" && !e.shiftKey) ||
                    ((tree || e.ctrlKey) && key === "j");
                const up =
                    key === "ArrowUp" ||
                    (key === "Tab" && e.shiftKey) ||
                    ((tree || e.ctrlKey) && key === "k");
                if (down || up) {
                    stop();
                    const n = results.length;
                    if (n) setIndex((index + (down ? 1 : -1) + n) % n);
                }
                return;
            }
            if (!vim) return;
            if (editing) {
                if (key !== "Tab") return;
                setEditing(false);
            }
            if (e.ctrlKey && !["j", "k"].includes(key)) return;
            stop();
            const items = controls();
            const active = document.activeElement as HTMLElement;
            const current = items.indexOf(active);
            if (!panel) returnTo.current = current >= 0 ? active : null;
            const focus = (element?: HTMLElement) => {
                element?.focus({ preventScroll: true });
                element?.scrollIntoView({ block: "nearest", behavior: "instant" });
            };
            const position = (fraction: number) => {
                const distance = (el: HTMLElement) =>
                    Math.abs(el.getBoundingClientRect().top - innerHeight * fraction);
                items.sort((a, b) => distance(a) - distance(b))[0]?.focus({ preventScroll: true });
            };
            const wait = (value: string) => {
                window.clearTimeout(timer.current);
                setPrefix(value);
                timer.current = window.setTimeout(() => setPrefix(""), 1600);
            };
            if (panel === "guide") {
                if (key === "?" || key === "q") open("");
                else document.querySelector("dialog")?.scrollBy(0, key === "k" ? -60 : 60);
                return;
            }
            if (key === " ") {
                wait("Space");
                return;
            }
            if (prefix === "Space" && key === "s") {
                wait("Space s");
                return;
            }
            if (!prefix && key === "g") {
                wait("g");
                return;
            }
            setPrefix("");
            if (key === ":") open("commands");
            else if (key === "?" || key === "F1") open("guide");
            else if (key === "/" || (prefix === "Space s" && key === "f")) open("search");
            else if (prefix === "Space s" && key === "b") open("buffers");
            else if (key === "-" || (prefix === "Space" && key === "e")) open("tree");
            else if (key === "q") {
                if (panel) open("");
                else setVim(false);
            } else if (key === "Tab") {
                const i = Math.max(0, buffers.indexOf(path));
                select(buffers[(i + (e.shiftKey ? -1 : 1) + buffers.length) % buffers.length]);
            } else if (key === "h") {
                if (panel) open("");
                else if (path !== "/" && buffers.length > 1) router.back();
                else open("tree");
            } else if (key === "g" && prefix === "g") focus(items[0]);
            else if (key === "G") focus(items.at(-1));
            else if (["H", "M", "L"].includes(key)) position(key === "H" ? 0.05 : key === "M" ? 0.5 : 0.91);
            else if (["J", "K"].includes(key) || e.ctrlKey) {
                const delta = (key.toLowerCase() === "j" ? 1 : -1) * (e.ctrlKey ? 22 : innerHeight / 2);
                (document.querySelector("dialog[open]") || window).scrollBy({
                    top: delta,
                    behavior: "instant",
                });
                position(0.5);
            } else if (["j", "k", "ArrowDown", "ArrowUp"].includes(key)) {
                const step = key === "k" || key === "ArrowUp" ? -1 : 1;
                if (current < 0 && active?.id && active !== document.body) {
                    const after = items.findIndex(
                        (el) => active.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING,
                    );
                    const start = after < 0 ? items.length : after;
                    focus(items[(start + (step < 0 ? -1 : 0) + items.length) % items.length]);
                } else focus(items[(current + step + items.length) % items.length]);
            } else if (["Enter", "l", "i"].includes(key)) {
                const el = items[current];
                if (el?.matches("input,textarea,select")) setEditing(true);
                else if (key !== "i") {
                    if (el instanceof HTMLVideoElement) {
                        if (el.paused) void el.play();
                        else el.pause();
                    } else if (
                        el instanceof HTMLAnchorElement &&
                        el.origin === window.location.origin &&
                        el.pathname === path &&
                        el.hash
                    ) {
                        window.history.pushState(null, "", el.href);
                        focusSection(el.hash.slice(1));
                    } else el?.click();
                }
            }
        }
        window.addEventListener("keydown", keydown, true);
        return () => window.removeEventListener("keydown", keydown, true);
    }, [
        destination,
        vim,
        editing,
        panel,
        prefix,
        results,
        index,
        open,
        path,
        select,
        buffers,
        picker,
        router,
        setIndex,
        setVim,
    ]);
    return editing ? "INSERT · Esc for normal" : prefix;
}
