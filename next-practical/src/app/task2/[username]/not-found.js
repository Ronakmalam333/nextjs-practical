'use client';

import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <h1>
        404 - User Not Found
      </h1>
      <div>
        <Link href="/task2">
          Back to Users
        </Link>
        <Link href="/">
          Go to Home
        </Link>
      </div>
    </div>
  );
}
