"use client";

export default function GlobalError({ reset }: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html lang="en" className="light" style={{ colorScheme: "light" }}>
            <body style={{ margin: 0, background: "#fff", color: "#0d141b", fontFamily: "system-ui, sans-serif" }}>
                <main style={{ maxWidth: "36rem", margin: "4rem auto", padding: "1.5rem" }}>
                    <h1>Something went wrong</h1>
                    <p>We could not load this page. Please try again.</p>
                    <button type="button" onClick={reset} style={{ padding: "0.75rem 1rem", cursor: "pointer" }}>
                        Try again
                    </button>
                </main>
            </body>
        </html>
    );
}
