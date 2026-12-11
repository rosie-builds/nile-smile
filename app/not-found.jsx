import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="offline">
      <div className="offline-in">
        <h1 className="h2">404</h1>
        <p className="lead">This page does not exist in the demo build.</p>
        <Link href="/" className="btn">
          Back to Nile Smile
        </Link>
      </div>
    </main>
  );
}
