import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <h2>
        Page not found<span>.</span>
      </h2>
      <Link className="pill" href="/">
        Return home
      </Link>
    </div>
  );
}
