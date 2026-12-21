import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-bold text-ink">Not found</h1>
      <p className="text-muted">That deck does not exist, or it was removed.</p>
      <Link href="/" className="font-medium text-accent-dark hover:underline">
        Back to all decks
      </Link>
    </main>
  );
}
