import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="font-heading text-6xl font-black text-cyan2">404</p>
      <h1 className="mt-3 font-heading text-2xl font-extrabold text-white">This game wandered off</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        The page you are looking for does not exist. Head back to the homepage and pick a free game.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-gradient-to-r from-violet2 to-cyan2 px-6 py-3 font-heading text-sm font-extrabold text-white"
      >
        Back to free games
      </Link>
    </div>
  );
}
