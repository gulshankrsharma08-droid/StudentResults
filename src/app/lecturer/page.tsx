'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LecturerLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/lecturer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        router.push('/lecturer/dashboard');
      } else {
        const data = await res.json();
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-center flex-col" style={{ minHeight: '100vh', padding: '2rem' }}>
      <div className="container animate-fade-in" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="glass-card flex-col gap-2" style={{ border: '1px solid rgba(168, 85, 247, 0.4)' }}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '2rem', color: '#c084fc' }}>Lecturer Portal</h2>
            <p>Sign in to manage results for your subjects.</p>
          </div>
          
          <form onSubmit={handleLogin} className="flex-col gap-1">
            <div className="flex-col" style={{ marginBottom: '1rem' }}>
              <label style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Username</label>
              <input 
                type="text" 
                className="glass-input" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                required 
              />
            </div>
            
            <div className="flex-col" style={{ marginBottom: '1.5rem' }}>
              <label style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Password</label>
              <input 
                type="password" 
                className="glass-input" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            {error && (
              <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button type="submit" className="glass-button" style={{ background: '#a855f7' }} disabled={loading}>
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
            <Link href="/" style={{ color: 'var(--text-secondary)' }}>
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
