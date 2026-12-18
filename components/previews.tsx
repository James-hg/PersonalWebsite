"use client";

import { useState } from "react";
import { CookingPot, Clock, Lock, BookOpen, Check } from "lucide-react";

export function CalendarPreview() {
    const [meeting, setMeeting] = useState(false);
    return (
        <section className="demo habitArt" aria-label="Smart Habit concept">
            <div className="sheet">
                <p className="mono">Concept preview · Today</p>
                <h2>Monday</h2>
                <div className="agenda" aria-live="polite">
                    <div><time>09:00</time><span><Lock/>Algorithms lecture</span></div>
                    {meeting && <div><time>10:00</time><span><Lock/>Team meeting</span></div>}
                    <div><time>{meeting ? "11:00" : "10:00"}</time><span className="move"><BookOpen/>AWS study · 45 min</span></div>
                    {!meeting && <div><time>11:00</time><span>Free time</span></div>}
                </div>
                <button onClick={() => setMeeting(!meeting)}>{meeting ? "Remove meeting" : "Add a 10 AM meeting"}</button>
            </div>
        </section>
    );
}

export function ShopPreview() {
    const [served, setServed] = useState(0);
    const [studied, setStudied] = useState(false);
    const hours = served + Number(studied);
    const cash = served * 8 + (studied ? served * 4 : 0);
    const closed = hours === 3;
    return (
        <section className="demo shopArt" aria-label="Bukicuti concept">
            <div className="sheet shop">
                <p className="mono">Concept preview · Day 01</p>
                <h2>Grandpa’s Hotpot</h2>
                <div className="counter"><CookingPot size={65}/></div>
                <div aria-live="polite">
                    <div className="till"><span><Clock size={18}/>{12 + hours}:00</span><span>${cash} earned</span></div>
                    <p>{closed ? `Shift over! You served ${served} bowls. Can you earn $24 another way?` :
                        studied ? "Recipe unlocked. Each bowl now earns $12." :
                        served ? "The lunch rush is on. Each bowl earns $8 and takes one hour." :
                        "The shop closes at 15:00. Serve a bowl for $8 or spend your first hour learning a $12 recipe."}</p>
                </div>
                {closed ? <button onClick={() => { setServed(0); setStudied(false); }}>Play again</button> :
                    <><button onClick={() => setServed(served+1)}>Serve a bowl</button>
                    {hours === 0 && <button onClick={() => setStudied(true)}>Study recipe</button>}</>}
            </div>
        </section>
    );
}

export function Practice() {
    const [choice, setChoice] = useState("");
    return (
        <section className="demo quizzz" aria-label="Sample practice question">
            <div className="sheet">
                <p className="mono">Sample question · Cloud computing</p>
                <h2>Which AWS service stores objects in buckets?</h2>
                {["EC2", "S3", "Lambda"].map(answer =>
                    <button key={answer} aria-pressed={choice === answer} onClick={() => setChoice(answer)}>{answer}</button>)}
                <p aria-live="polite">{!choice ? "Pick an answer for instant feedback." :
                    choice === "S3" ? <><Check size={18}/> Correct! S3 stores objects in buckets.</> :
                    choice === "EC2" ? "EC2 provides virtual machines. Try again." : "Lambda runs functions. Try again."}</p>
            </div>
        </section>
    );
}
