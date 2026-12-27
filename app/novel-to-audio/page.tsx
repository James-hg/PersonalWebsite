import CaseStudy from "@/components/case-study";

export default function Leaf() {
    return (
        <CaseStudy title="Leaf" label="Local application · Novel to Audio v2"
            intro="What started as an audiobook pipeline is now a local library for reading, writing and listening to novels. The browser and command line share the same books and background jobs."
            links={[["View code", "https://github.com/James-hg/novel_to_audio"]]}>
            <section>
                <h2>One library, three ways to use it</h2>
                <p>Import TXT, HTML or EPUB, review chapters, then read or listen without losing your place. Reading position and audio timestamps are saved independently. The player supports chapter navigation, speed controls and a sleep timer.</p>
                <h3>From a script to an application</h3>
                <p>Python and FastAPI serve a local web interface backed by SQLite. Background jobs expose progress, pause and retry controls. Exports include manuscripts, chapter audio and M4B audiobooks with navigation markers.</p>
            </section>
            <section>
                <h2>Choose where processing happens</h2>
                <p>Writing runs through local Ollama. Narration can use the built-in macOS voice or Google Cloud Text-to-Speech. A local usage ledger reserves characters before requests and pauses work when the configured allowance is exhausted. It cannot account for unrelated usage in the same cloud account.</p>
                <h3>Review before continuing</h3>
                <p>Imported source text remains available for comparison. Flagged or missing chapters need review before they join the library. That makes recovery and inspection part of the workflow, alongside the conversion itself.</p>
            </section>
        </CaseStudy>
    );
}
