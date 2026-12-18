"use client";

import { useState } from "react";

const faces = ["smile", "heart", "terminal", "wink"];

export default function Computer() {
    const [face, setFace] = useState(0);
    return (
        <button type="button" className="computer" onClick={() => {
                setFace((face + 1) % faces.length);
                window.dispatchEvent(new CustomEvent("portfolio", { detail: "desktop" }));
            }}
            aria-label={`boot me! Open retro desktop, currently showing ${faces[face]}`}>
            <svg viewBox="0 0 560 486" fill="var(--paper)" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
                <defs>
                    <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="1.25" fill="currentColor" stroke="none"/>
                    </pattern>
                    <pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse">
                        <path strokeWidth="1" stroke="var(--paper)" opacity=".11" d="M0 1H5"/>
                    </pattern>
                </defs>
                <path fill="url(#dots)" stroke="none" d="M18 395l172-92 344 43-194 120z"/>
                <path fill="none" d="M380 296c86 16 171-64 150 4-13 43-129 43-91 95M119 327c-92-9-56 50-5 38"/>
                <g className="machine">
                    <path fill="currentColor" d="M127 308v32l227 34 103-50v-42z"/>
                    <path d="M130 308v24l222 33 99-45v-29z"/>
                    <path fill="url(#dots)" d="M352 365v-29l99-45v29z"/>
                    <path d="M115 63l103-38q6-2 15-1l215 27q15 2 15 17l10 227q1 12-10 17l-105 48z"/>
                    <path fill="url(#dots)" d="M351 96l104-42q8 4 8 14l10 227q1 12-10 17l-105 48z"/>
                    <path d="M122 62l221 29q17 2 17 20l8 235q0 17-15 15l-237-36q-14-2-14-18l5-231q0-16 15-14z"/>
                    <path fill="none" strokeWidth="2" d="M381 350l-9-240q0-14-9-18l-226-31M464 260l-81 37"/>
                    {Array.from({length: 13}, (_, i) => <path key={i} strokeWidth="4" d={`M${389+i*5.8} ${131-i*2.45}l2 43`}/>)}
                    {Array.from({length: 10}, (_, i) => <path key={i} strokeWidth="3" d={`M${392+i*6} ${310-i*2.7}v15`}/>)}
                    <g transform="matrix(1 .14 0 1 126 81)">
                        <rect width="215" height="172" rx="19"/>
                        <path fill="url(#dots)" d="M7 7q-7 5-7 13v133q0 19 20 19h174l-17-19-156-18z"/>
                        <path fill="currentColor" d="M27 16Q102 11 188 16Q202 17 202 34Q206 92 202 139Q202 156 186 157Q108 161 31 157Q14 157 14 138Q10 81 14 32Q15 18 27 16Z"/>
                        <path d="M24 53V36Q24 26 34 26H61" fill="none" stroke="var(--paper)" opacity=".45" strokeWidth="2"/>
                        <g key={face} className="expression" fill="var(--paper)" stroke="none">
                            {face === 1 ? <path fill="var(--red)" d="M68 62h10V52h20v10h10v10h10V62h10V52h20v10h10v30h-10v10h-10v10h-10v10h-10v10h-10v-10H98v-10H88v-10H78V92H68z"/> :
                            face === 2 ? <path d="M62 52h12v12h12v12h12v12H86v12H74v12H62v-12h12V88h12V76H74V64H62zm48 52h44v10h-44z"/> :
                            <>
                                <g className="eyes"><path d="M75 53h13v30H75z"/><path d={face === 0 ? "M133 53h13v30h-13z" : "M126 68h26v10h-26z"}/></g>
                                <path d="M66 98h11v10h11v9h44v-9h11V98h11v12h-10v10h-11v8H87v-8H76v-10H66z"/>
                            </>}
                        </g>
                        <rect x="15" y="16" width="188" height="140" rx="19" fill="url(#lines)" stroke="none"/>
                        <rect x="5" y="193" width="32" height="30" rx="3"/>
                        <path d="M21 198v20m-10-10h20m-17-7 14 14m0-14-14 14" stroke="var(--red)" strokeWidth="4"/>
                        <rect x="112" y="198" width="101" height="10" fill="currentColor" rx="4"/>
                        <path d="M188 219h17" strokeWidth="5" stroke="var(--red)"/>
                        <path d="M-14 233h252" strokeWidth="1.8"/>
                    </g>
                </g>
                <g transform="matrix(1 .16 -.87 .51 135 347)">
                    <rect y="19" width="254" height="117" rx="7" fill="currentColor"/>
                    <rect width="254" height="117" rx="7"/>
                    {[12,36,60,84].map((y,row) => <g key={y}>
                        {Array.from({length:row===3 ? 5 : 10}, (_,i) => {
                            const x = 10+i*23.5+(row===3 && i>1 ? 117.5 : 0);
                            return <g key={i} strokeWidth="2.3">
                                <rect x={x} y={y+4} width={row===3 && i===1 ? 138 : 20} height="17" rx="2" fill="currentColor"/>
                                <rect x={x} y={y} width={row===3 && i===1 ? 138 : 20} height="17" rx="2" fill={row===0 && i===0 ? "var(--red)" : "var(--paper)"}/>
                            </g>;
                        })}
                    </g>)}
                </g>
                <path d="M380 419q-3-10 10-21l26-18q18-12 42 2 17 12 5 26l-26 22q-30 21-57-11Z"/>
                <path fill="url(#dots)" d="M380 415q23 19 46 4l42-27q4 12-13 24l-19 15q-35 21-56-16z"/>
                <path d="M401 392l46 10m-22-5 24-19"/>
                <path fill="none" strokeWidth="5" d="M77 115l-32-13m39-8L67 70m6 65-25 4"/>
                <path fill="var(--red)" stroke="none" d="M507 131q0 32 26 34-25 4-26 35-4-31-27-35 24-3 27-34ZM65 239q1 23 19 25-18 2-19 25-2-22-20-25 18-2 20-25Z"/>
            </svg>
            <span className="hint">boot me!
                <svg viewBox="0 0 70 42" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"><path d="M66 4q-6 40-60 23m13-7L5 27l10 12"/></svg>
            </span>
        </button>
    );
}
