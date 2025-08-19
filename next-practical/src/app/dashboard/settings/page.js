import Link from 'next/link';

export default function Page() {
  return (
    <div>
      <h1>Settings Page</h1>
      <p>This is the settings page where users can configure their preferences.</p>
      <div>
        <Link href="/dashboard">← Back to Dashboard</Link>
      </div>
    </div>
  );
}
