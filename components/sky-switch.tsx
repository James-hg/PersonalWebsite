const moves = ["kick", "sniper", "burst", "pulse"] as const;
type Move = (typeof moves)[number];

export function drawMove(remaining: Move[], previous?: Move) {
    if (!remaining.length) remaining.push(...moves);
    const options = remaining.filter(move => move !== previous);
    const next = options[Math.floor(Math.random() * options.length)];
    remaining.splice(remaining.indexOf(next), 1);
    return next;
}

function Luminary({ sun }: { sun: boolean; move?: Move }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            stroke="#252018"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {sun ? (
                <>
                    {Array.from({ length: 12 }, (_, i) => (
                        <path
                            key={i}
                            d="M50 21L60 3L70 21"
                            transform={`rotate(${30 * i} 60 60)`}
                            fill="#ff8234"
                        />
                    ))}
                    <circle cx="60" cy="60" r="42" fill="#ffbf32" />
                    <path d="M25 64Q35 101 74 94" stroke="#f29421" strokeWidth="6" />
                    <path d="M36 33Q44 26 55 25" stroke="#ffec96" strokeWidth="5" />
                </>
            ) : (
                <>
                    <path d="M84 15A50 50 0 1 0 109 74Q75 89 71 54Q68 29 84 15Z" fill="#fff0bf" />
                    <path d="M18 63Q22 102 69 103" stroke="#d7bd88" strokeWidth="6" />
                    <g fill="#d5ba8a" stroke="none">
                        <circle cx="50" cy="24" r="6" />
                        <circle cx="37" cy="30" r="3" />
                        <circle cx="81" cy="91" r="5" />
                    </g>
                    <path d="M99 23Q99 39 110 40Q99 41 99 54Q97 41 87 40Q97 39 99 23Z" fill="#ffc84c" />
                </>
            )}
            <g transform={sun ? "translate(0 0)" : "translate(-13 2)"}>
                <g className="sneak">
                    <g className="skyEyes">
                        <ellipse cx="42" cy="49" rx="17" ry="21" fill="#fffdf3" />
                        <ellipse cx="72" cy="54" rx="14" ry="11" fill="#fffdf3" />
                        <g fill="#24201c" stroke="none">
                            <ellipse cx="35" cy="47" rx="8" ry="12" />
                            <circle cx="66" cy="54" r="6" />
                            <circle cx="38" cy="43" r="3" fill="white" />
                            <circle cx="68" cy="52" r="2" fill="white" />
                        </g>
                        <path d="M24 26Q31 15 46 20M61 35L84 44" strokeWidth="5" />
                    </g>
                    <path d="M43 75Q63 81 78 68Q65 95 43 75Z" fill="#252018" />
                    <path d="M56 79Q54 96 66 93Q75 91 69 76Z" fill="#ff7774" strokeWidth="2.5" />
                    <path d="M62 80L63 86" strokeWidth="2" />
                </g>
                <g className="awake">
                    <g className="skyEyes">
                        {[47, 73].map((x) => (
                            <g key={x}>
                                <ellipse cx={x} cy="54" rx="13" ry="18" fill="#fffdf3" />
                                <g className="pupils">
                                    <ellipse cx={x} cy="54" rx="6.5" ry="10" fill="#24201c" stroke="none" />
                                    <circle cx={x + 2} cy="50" r="2.6" stroke="none" fill="white" />
                                </g>
                            </g>
                        ))}
                    </g>
                    <path d="M48 80Q60 92 74 77M71 76L77 79" />
                    <path d="M32 73L30 77M38 74L36 78" stroke="#e57950" />
                </g>
            </g>

        </svg>
    );
}

export function SkySwitch({ dark, toggle, move, skin }: { move: Move; skin: number; dark: boolean; toggle: () => void }) {
    return (
        <div className="skyStage" data-move={move} data-skin={skin}>
            <button
                type="button"
                className="skySwitch"
                aria-label="Toggle dark mode"
                aria-pressed={dark}
                title={dark ? "Wake up the sun" : "Wake up the moon"}
                onClick={toggle}
            >
                <span className="day" aria-hidden="true">
                    <Luminary sun move={dark ? undefined : move} />
                </span>
                <span className="night" aria-hidden="true">
                    <Luminary sun={false} move={dark ? move : undefined} />
                </span>
                <svg
                    className="hideout"
                    aria-hidden="true"
                    viewBox="0 0 170 80"
                    stroke="#252018"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                >
                    <path
                        d="M11 56C-3 39 15 20 35 29C41 2 77-4 92 23C111 7 138 20 138 39C173 28 179 68 144 68H34Q15 68 11 56Z"
                        fill="#fffdf1"
                    />
                    <path
                        d="M20 51Q26 60 39 59H132M47 28Q52 17 62 16"
                        fill="none"
                        stroke="#ccd3d3"
                        strokeWidth="6"
                    />
                    <path d="M26 76H65M78 76H89" stroke="currentColor" />
                </svg>
                <svg className="skyHearts" aria-hidden="true" viewBox="0 0 100 100">
                    <path d="M50 82C42 74 15 57 15 38C15 22 34 16 50 33C66 16 85 22 85 38C85 57 58 74 50 82Z" fill="#f17b78" stroke="#252018" strokeWidth="3" />
                    <path d="M14 10l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffc84c" />
                    <path d="M85 7l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffc84c" />
                </svg>
            </button>
        </div>
    );
}
