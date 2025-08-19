'use client';

import { useParams } from 'next/navigation';

export default function UserProfile() {
  const params = useParams();
  const username = params.username;

  return (
    <div>
      <h1>User Profile</h1>
      <p>Username: <strong>{username}</strong></p>
      <p>This is the dynamic profile page for user: {username}</p>
    </div>
  );
}
