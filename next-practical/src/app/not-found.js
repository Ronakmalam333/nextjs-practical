'use client';

export default function NotFound() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#333' }}>404 - User Not Found</h1>
      <p style={{ fontSize: '1.2rem', color: '#666' }}>
        The user you're looking for doesn't exist.
      </p>
      <a href="/" style={{
        marginTop: '20px',
        padding: '10px 20px',
        backgroundColor: '#0070f3',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '5px'
      }}>
        Go back to Home
      </a>
    </div>
  );
}
