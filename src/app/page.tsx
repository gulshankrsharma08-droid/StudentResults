import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex-col flex-center" style={{ minHeight: '100vh', padding: '2rem' }}>
      <div className="container animate-fade-in" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #60a5fa, #c084fc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Student Results Portal
        </h1>
        <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto', color: '#cbd5e1' }}>
          A secure, seamless, and modern gateway to academic performance. Select your portal to proceed.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', width: '100%', maxWidth: '900px', flexWrap: 'wrap', justifyContent: 'center' }}>
        
        {/* Left Column - Admin */}
        <div style={{ flex: '1 1 400px', display: 'flex' }}>
          <Link href="/admin" style={{ width: '100%', display: 'block' }}>
            <div className="glass-card flex-col flex-center" style={{ height: '100%', padding: '3rem 2rem', gap: '1.5rem', cursor: 'pointer' }}>
              <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1.5rem', borderRadius: '50%', color: '#3b82f6' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Admin Portal</h2>
              <p style={{ margin: 0, fontSize: '0.95rem', opacity: 0.8 }}>Manage students, subjects, semesters, and securely publish results.</p>
            </div>
          </Link>
        </div>

        {/* Right Column - Student & Lecturer */}
        <div className="flex-col" style={{ flex: '1 1 400px', gap: '1.5rem' }}>
          <Link href="/student" style={{ flex: 1, display: 'block' }}>
            <div className="glass-card flex-col flex-center" style={{ height: '100%', padding: '2rem', gap: '1rem', cursor: 'pointer' }}>
              <div style={{ background: 'rgba(192, 132, 252, 0.1)', padding: '1.5rem', borderRadius: '50%', color: '#c084fc' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Student Portal</h2>
              <p style={{ margin: 0, fontSize: '0.95rem', opacity: 0.8 }}>Login with your Student ID to view your semester grades and analytics.</p>
            </div>
          </Link>

          <Link href="/lecturer" style={{ flex: 1, display: 'block' }}>
            <div className="glass-card flex-col flex-center" style={{ height: '100%', padding: '2rem', gap: '1rem', cursor: 'pointer' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1.5rem', borderRadius: '50%', color: '#10b981' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                </svg>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Lecturer Portal</h2>
              <p style={{ margin: 0, fontSize: '0.95rem', opacity: 0.8 }}>Login to view assigned subjects and manage student results.</p>
            </div>
          </Link>
        </div>
      </div>
      
      <div style={{ marginTop: 'auto', paddingTop: '4rem', color: '#64748b', fontSize: '0.85rem' }}>
        © {new Date().getFullYear()} Academic Results System. All rights reserved.
      </div>
    </main>
  );
}
