import Link from 'next/link';

export default function Page() {
  return (
    <div>
      <h1>Profile Page</h1>
      <p>This is the main profile page.</p>
      <div>
        <h3>Dynamic Profile Examples:</h3>
        <ul>
          <li>
            <Link href="/dashboard/profile/Ronak-Malam">View Ronak's Profile</Link>
          </li>
          <li>
            <Link href="/dashboard/profile/Anmol-Sinha">View Anmol's Profile</Link>
          </li>
          <li>
            <Link href="/dashboard/profile/Jugendra-Kashyap">View Jugendra's Profile</Link>
          </li>
        </ul>
        <h4>Or add username at last after /dashboard/profile/add-here url parameters for specific user page</h4>
      </div>
    </div>
  );
}
