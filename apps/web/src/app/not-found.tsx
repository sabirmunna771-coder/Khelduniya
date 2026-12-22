import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl font-bold text-violet-400">404</p>
      <h1 className="mt-3 text-xl font-bold text-white">This game wandered off</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        The page you are looking for does not exist. Head back to the homepage and pick a free game.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block btn-primary rounded-lg px-5 py-2.5 text-sm font-semibold"
      >
        Back to free games
      </Link>
    </div>
  );
}
