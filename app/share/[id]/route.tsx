import { ImageResponse } from "next/og";
import { pagesForSharing } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
    return Object.keys(pagesForSharing).map((id) => ({ id }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const [title, summary] = pagesForSharing[id];
    return new ImageResponse(
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                background: "#f7f5ed",
                color: "#191914",
                width: "100%",
                height: "100%",
                padding: "68px",
                justifyContent: "space-between",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderBottom: "3px solid #191914",
                    paddingBottom: 24,
                    fontSize: 32,
                }}
            >
                <b>JH</b>
                <span>jameshoang.com</span>
            </div>
            <div
                style={{
                    display: "flex",
                    fontSize: title.length > 17 ? 86 : 123,
                    letterSpacing: "-0.065em",
                    fontWeight: 700,
                }}
            >
                {title}
                <span style={{ color: "#ed4021" }}>.</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", fontSize: 36 }}>
                <span
                    style={{
                        width: 24,
                        height: 24,
                        borderRadius: 24,
                        background: "#ed4021",
                        marginRight: 24,
                    }}
                />
                <span style={{ width: 930 }}>{summary}</span>
            </div>
        </div>,
        { width: 1200, height: 630 },
    );
}
