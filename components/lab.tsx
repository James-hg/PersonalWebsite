"use client";

import { useState } from "react";
import { ArrowRight, Server, Database, Braces, Laptop } from "lucide-react";

const flows = {
    cloud: [
        ["Browser", "A student requests a new study plan. One request becomes one job."],
        ["Queue", "The job waits here until a worker is available. I’m exploring how SQS handles retries."],
        ["Worker", "A Java worker could calculate a schedule outside the web request."],
        ["Database", "I’d save the plan under a unique job ID so a retry can’t duplicate it."],
    ],
    quizzz: [
        ["Browser", "Upload a Word file, review flagged questions and publish your set."],
        ["Next.js", "The server checks the session and handles imports and grading."],
        [
            "Drizzle",
            "A question edit creates a new revision. Existing attempts keep the original revision ID.",
        ],
        ["PostgreSQL", "Stores questions, revisions and results so a student can resume a session."],
    ],
    creek: [
        ["Reviewer", "Select an incident to see the location, photos and changes."],
        ["Next.js", "The incident endpoint fetches the details for the selected report."],
        ["Supabase", "Database access rules control which records are available."],
        ["History", "The history panel presents changes for that incident alongside its details."],
    ],
    xp: [
        ["React", "The player selects an object or enters a puzzle answer."],
        ["Spring Boot", "The backend validates game state instead of trusting the client."],
        ["Python", "Puzzle generation supplies content for the game."],
        ["PostgreSQL", "Game state is stored using Spring Data JPA."],
    ],
};

export function Architecture({ name }: { name: keyof typeof flows }) {
    const [active, setActive] = useState(0);
    const [jobs, setJobs] = useState(0);
    const [saved, setSaved] = useState(0);
    const [paused, setPaused] = useState(false);
    const flow = flows[name];
    return (
        <div className="routeDemo">
            <p className="mono">
                {name === "cloud"
                    ? "Interactive model · No AWS resources used"
                    : "Architecture · Explore each component"}
            </p>
            <div className="nodes">
                {flow.map(([label], i) => {
                    const Icon = [Laptop, Server, Braces, Database][i];
                    return (
                        <button key={label} aria-pressed={active === i} onClick={() => setActive(i)}>
                            <Icon />
                            {label}
                        </button>
                    );
                })}
            </div>
            <p aria-live="polite">{flow[active][1]}</p>
            {name === "cloud" && (
                <div className="simulation">
                    <p aria-live="polite">
                        {jobs} queued · {saved} saved · Worker {paused ? "paused" : "ready"}
                    </p>
                    <button
                        onClick={() => {
                            setJobs(jobs + 1);
                            setActive(1);
                        }}
                    >
                        Queue a plan
                    </button>
                    <button
                        onClick={() => {
                            setPaused(!paused);
                            setActive(2);
                        }}
                    >
                        {paused ? "Resume" : "Pause"} worker
                    </button>
                    <button
                        disabled={!jobs || paused}
                        onClick={() => {
                            setJobs(jobs - 1);
                            setSaved(saved + 1);
                            setActive(3);
                        }}
                    >
                        Process one <ArrowRight size={16} />
                    </button>
                </div>
            )}
        </div>
    );
}

export function CloudLab() {
    return (
        <section className="wrap journal" id="cloud">
            <h2>Cloud Lab</h2>
            <p>
                I’m learning AWS by exploring how I’d deploy Smart Habit. What happens to new requests when
                a worker goes offline? Pause the worker, queue a few plans and bring it back.
            </p>
            <Architecture name="cloud" />
            <details>
                <summary>What I’m learning next</summary>
                <p>
                    I want to package a Java worker in Docker, deploy it through a CI pipeline, describe its
                    infrastructure with Terraform and track queue delays in CloudWatch.
                </p>
            </details>
        </section>
    );
}
