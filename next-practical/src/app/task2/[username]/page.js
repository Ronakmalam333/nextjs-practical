'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function UserPage({ params }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const users = await response.json();
        
        const foundUser = users.find(u => u.username === params.username);
        
        if (foundUser) {
          setUser(foundUser);
        } else {
          notFound();
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [params.username]);

  if (loading) {
    return (
      <div>
        <h1>Loading user details...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <h1>Error: {error}</h1>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div>
      <Link 
        href="/task2"
      >
         Back to Users
      </Link>

      <div>
        <h1>
          {user.name}'s Profile
        </h1>
        
        <div>
          <h3>Contact Information</h3>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> 
            <a 
              href={`http://${user.website}`} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              {user.website}
            </a>
          </p>
        </div>

        <div>
          <h3>Address</h3>
          <p>{user.address?.street}, {user.address?.suite}</p>
          <p>{user.address?.city}, {user.address?.zipcode}</p>
        </div>

        <div>
          <h3>Company</h3>
          <p><strong>{user.company?.name}</strong></p>
          <p>{user.company?.catchPhrase}</p>
          <p><em>{user.company?.bs}</em></p>
        </div>

        <div>
          <h3>Visit Website</h3>
          <a 
            href={`http://${user.website}`} 
            target="_blank" 
            rel="noopener noreferrer"
            >
            Go to {user.website}
          </a>
        </div>
      </div>
    </div>
  );
}
