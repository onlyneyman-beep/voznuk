import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6" data-namespace="notFound">
      <h1 className="name-clock__line">Page not found</h1>
      <Link href="/" className="header-link-item">
        Back home
      </Link>
    </main>
  );
}
