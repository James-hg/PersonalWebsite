import CaseStudy from "@/components/case-study";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("frenchmate");

export default function FrenchMate() {
    return (
        <CaseStudy title="FrenchMate" label="Mac application · French study companion"
            intro="Following a French class and studying it afterwards are different jobs. FrenchMate connects them: live transcription, recorded lectures, editable notes and vocabulary practice in one local Mac app."
            links={[["View code", "https://github.com/James-hg/FrenchMate"]]}>
            <p className="mono projectStack">Java 25 · JavaFX · SQLite · Swift · whisper.cpp · Ollama</p>
            <div className="projectChapters">
                <section>
                    <p className="mono chapterNumber">01</p>
                    <h2>From class to a searchable library</h2>
                    <p>Import a recording, including lectures split across several files, and transcribe it locally with whisper.cpp and FFmpeg. Search French or English across lectures, then jump to a timestamp to replay the matching speech. Live mode captures the selected application’s audio and shows French with English beneath it.</p>
                    <p>The JavaFX interface brings lectures, transcripts, slides and study tools together. A Swift helper handles macOS audio capture, window selection and text recognition.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">02</p>
                    <h2>Keep the source beside the notes</h2>
                    <p>Local Ollama models turn transcripts into notes using the headings and vocabulary format of existing study material. Generated sections can be reviewed beside the source, edited or locked before another pass. Version history preserves earlier notes.</p>
                    <p>Processing runs in a resumable queue, one lecture at a time. Live class assistance takes priority over background work. Transcripts and suggested answers remain material to check, rather than a substitute for reviewing the lesson.</p>
                </section>
                <section>
                    <p className="mono chapterNumber">03</p>
                    <h2>Turn yesterday’s lesson into today’s practice</h2>
                    <p>Vocabulary suggestions become saved flashcards after review. Practice combines meaning choices, typed answers and spaced review. The Review page revisits lesson topics and homework, while SQLite keeps the library and study state on this Mac.</p>
                    <p>Notes can be exported as Word, PDF or Markdown, and transcripts as subtitles. The app is packaged as FrenchMate.app with its own Java runtime; speech tools and local models are separate dependencies. It is a personal desktop preview.</p>
                </section>
            </div>
        </CaseStudy>
    );
}
