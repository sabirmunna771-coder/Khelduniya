import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-gradient font-heading text-8xl font-black">404</p>
      <h1 className="heading-3d-sm mt-3 font-heading text-2xl font-extrabold text-white">This game wandered off</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        The page you are looking for does not exist. Head back to the homepage and pick a free game.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block btn-gold rounded-full px-7 py-3.5 font-heading text-sm font-black"
      >
        Back to free games
      </Link>
    </div>
  );
}
