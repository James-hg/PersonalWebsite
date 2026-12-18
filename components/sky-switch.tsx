const moves = ["kick", "sniper", "burst", "pulse"] as const;
type Move = (typeof moves)[number];

export function drawMove(remaining: Move[], previous?: Move) {
    if (!remaining.length) remaining.push(...moves);
    const options = remaining.filter(move => move !== previous);
    const next = options[Math.floor(Math.random() * options.length)];
    remaining.splice(remaining.indexOf(next), 1);
    return next;
}

function Gear({ move }: { move: Move }) {
    return (
        <g className="gear">
            <g fill="#424b50">
                <path d="M11 40Q14 5 55 5Q98 4 102 40L98 55H89L84 38L22 41Z" />
                <path d="M38 10L56 5L72 7L67 31L42 32Z" fill="var(--paint)" />
                <path d="M5 34L88 28L93 40L7 46Z" fill="#252832" />
                <path d="M13 38L64 34" stroke="var(--trim)" />
                <rect x="84" y="30" width="20" height="29" rx="6" />
                <path d="M90 39H98M90 45H98M90 51H98" stroke="#fff8dc" />
            </g>
            <g className="blaster" fill="var(--paint)">
                {move === "sniper" ? (
                    <>
                        <path d="M-101 83H-32" strokeWidth="7" />
                        <path d="M-108 77H-87V89H-108ZM-33 71H27V84H-33Z" fill="#465459" />
                        <path d="M-52 75V57H-23V61H8V57H23V72H8V68H-23V75Z" />
                        <path d="M-45 62V70" stroke="var(--trim)" strokeWidth="5" />
                        <path d="M-60 78H33L48 85L75 77V99L37 93L22 104H10L16 91H-60Z" />
                    </>
                ) : move === "burst" ? (
                    <>
                        <path d="M-85 82H-38M-69 81V68L-60 80" strokeWidth="6" />
                        <path d="M-23 87Q-24 103-40 108L-33 120Q-7 112-6 87Z" fill="#465459" />
                        <path d="M-55 75H-16V69H31L43 79L73 76V101L35 90H23L28 106H16L9 91H-55Z" />
                        <path d="M-47 81H-27M-29 108L-22 114" stroke="var(--trim)" strokeWidth="5" />
                    </>
                ) : (
                    <>
                        <path d="M-84 65L-28 71L16 54L9 73L72 64L56 86L73 96L18 94L4 111L-6 91H-54Z" />
                        <path d="M-77 98L-54 83L-15 82L-47 98Z" fill="var(--trim)" />
                        <path d="M-62 74L-29 78L-8 69" stroke="var(--trim)" strokeWidth="5" />
                    </>
                )}
                <path d="M-7 79L-1 87L5 79L11 87" stroke="var(--trim)" strokeWidth="5" />
                <path d="M32 86Q23 77 31 73Q39 69 46 81Q56 99 37 101Q25 100 32 86Z" fill="#fff8dc" />
                <path className="flash" d="M-80 80L-115 58L-111 74L-147 81L-112 89L-121 105Z" fill="var(--trim)" />
            </g>
        </g>
    );
}

function Luminary({ sun, move }: { sun: boolean; move?: Move }) {
    return (
        <svg
            viewBox="0 0 120 120"
            fill="none"
            stroke="#252018"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {move === "kick" && <g className="kick">
                <path d="M44 84Q26 65 -16 69" strokeWidth="8" />
                <g transform="translate(-31 0)">
                    <path d="M18 53L18 80Q-13 85-16 77Q-18 69-7 66L1 54Z" fill="var(--paint)" />
                    <path d="M-16 75H18V81H-12Z" fill="#fff8dc" />
                    <path d="M-5 64L1 67M0 59L6 62" />
                </g>
            </g>}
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
            {move && move !== "kick" && <Gear move={move} />}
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
                <i className="tracer" aria-hidden="true" />
                <svg className="pow" aria-hidden="true" viewBox="0 0 100 100">
                    <path
                        d="M10 15L38 30L51 2L60 31L94 10L77 45L99 58L70 64L81 96L48 78L20 99L26 65L1 54L23 44Z"
                        stroke="#252018"
                        strokeWidth="3"
                        fill="#ff6539"
                    />
                    <path
                        d="M29 33L49 42L65 25L61 49L81 60L55 60L48 77L41 57L20 55L37 47Z"
                        fill="#fff2ac"
                    />
                </svg>
            </button>
        </div>
    );
}
