'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function StudentLogin() {
  const [studentId, setStudentId] = useState('');
  const [dob, setDob] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const fetchCaptcha = async () => {
    try {
      const res = await fetch('/api/student/captcha');
      const data = await res.json();
      setCaptchaQuestion(data.question);
      setCaptchaToken(data.token);
      setCaptchaAnswer('');
    } catch (err) {
      console.error('Failed to load CAPTCHA');
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/student/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, dob, captchaAnswer, captchaToken }),
      });

      if (res.ok) {
        router.push('/student/dashboard');
      } else {
        const data = await res.json();
        setError(data.error || 'Login failed');
        if (data.error?.includes('CAPTCHA')) fetchCaptcha();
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
        <div className="glass-card flex-col gap-2">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '2rem', color: '#c084fc' }}>Student Portal</h2>
            <p>Sign in to view your academic results.</p>
          </div>
          
          <form onSubmit={handleLogin} className="flex-col gap-1">
            <div className="flex-col" style={{ marginBottom: '1rem' }}>
              <label style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Student ID</label>
              <input 
                type="text" 
                className="glass-input" 
                placeholder="e.g. STU001"
                value={studentId} 
                onChange={(e) => setStudentId(e.target.value)} 
                required 
              />
            </div>
            
            <div className="flex-col" style={{ marginBottom: '1.5rem' }}>
              <label style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Date of Birth</label>
              <input 
                type="date" 
                className="glass-input" 
                value={dob} 
                onChange={(e) => setDob(e.target.value)} 
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Optional if not set</span>
            </div>

            {captchaQuestion && (
              <div className="flex-col" style={{ marginBottom: '1.5rem', background: 'rgba(192, 132, 252, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(192, 132, 252, 0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <label style={{ fontWeight: 600 }}>Verify you are human</label>
                  <button type="button" onClick={fetchCaptcha} style={{ background: 'none', border: 'none', color: '#c084fc', cursor: 'pointer', fontSize: '0.85rem' }}>Refresh</button>
                </div>
                <div style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                  {captchaQuestion}
                </div>
                <input 
                  type="text" 
                  className="glass-input" 
                  placeholder="Your answer"
                  value={captchaAnswer} 
                  onChange={(e) => setCaptchaAnswer(e.target.value)} 
                  required 
                />
              </div>
            )}

            {error && (
              <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button type="submit" className="glass-button" style={{ background: '#c084fc' }} disabled={loading}>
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
