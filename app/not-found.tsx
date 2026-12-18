import Link from "next/link";

export default function Missing() {
    return (
        <main className="wrap case">
            <header>
                <p className="mono status">System error · File missing</p>
                <h1>404&nbsp;:/</h1>
                <p>This file isn’t on the disk. Press ⌘ K or Ctrl K to find another page.</p>
                <div className="actions">
                    <Link className="inkButton" href="/">
                        Restart at home
                    </Link>
                    <Link href="/projects">Browse projects →</Link>
                </div>
            </header>
        </main>
    );
}
