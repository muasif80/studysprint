import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-5 py-16">
      <h1 className="font-display text-3xl text-ink">Not found</h1>
      <p className="text-muted">That deck does not exist, or it was removed.</p>
      <Link href="/" className="link self-start">
        Back to all decks
      </Link>
    </main>
  );
}
