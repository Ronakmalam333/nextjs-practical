import Link from 'next/link';

export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <ul>
          <li>
            <Link href="/dashboard/profile">View Profile Page</Link>
          </li>
          <li>
            <Link href="/dashboard/settings">View Settings Page</Link>
          </li>
          <li>
            <Link href="/dashboard/profile/johndoe">View John Doe's Profile</Link>
          </li>
          <li>
            <Link href="/dashboard/profile/alice">View Alice's Profile</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
