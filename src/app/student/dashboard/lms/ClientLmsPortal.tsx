'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ClientLmsPortal({ student }: any) {
  const [isRegistered, setIsRegistered] = useState(student.lmsRegistered);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/student/lms-register', {
        method: 'POST',
      });
      if (res.ok) {
        setIsRegistered(true);
        router.refresh();
      } else {
        alert('Failed to register for LMS');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  const [lmsLoggedIn, setLmsLoggedIn] = useState(false);
  const [lmsUsername, setLmsUsername] = useState('');
  const [lmsPassword, setLmsPassword] = useState('');

  if (!isRegistered) {
    return (
      <div className="container animate-fade-in flex-col gap-4 flex-center" style={{ flex: 1, width: '100%', paddingTop: '4rem' }}>
        <div className="glass-card student-card flex-col flex-center" style={{ maxWidth: '600px', textAlign: 'center', padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', background: 'linear-gradient(to right, #4a84ccff, #c084fcff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Unlock Your Learning Potential
          </h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Register for the Learning Management System (LMS) to access premium courses like Python, Data Structures, and Algorithms directly from your student portal.
          </p>
          <button 
            onClick={handleRegister} 
            disabled={loading}
            className="glass-button" 
            style={{ fontSize: '1.2rem', padding: '1rem 2rem', width: '100%', maxWidth: '300px' }}
          >
            {loading ? 'Registering...' : 'Register for LMS Now'}
          </button>
        </div>
      </div>
    );
  }

  if (isRegistered && !lmsLoggedIn) {
    return (
      <div className="container animate-fade-in flex-col gap-4 flex-center" style={{ flex: 1, width: '100%', paddingTop: '4rem' }}>
        <div className="glass-card student-card flex-col flex-center" style={{ maxWidth: '400px', textAlign: 'center', padding: '3rem', width: '100%' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', background: 'linear-gradient(to right, #4ade80, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            LMS Portal Login
          </h2>
          <p style={{ marginBottom: '2rem', fontSize: '0.95rem', color: '#94a3b8' }}>Please authenticate to access your learning materials.</p>
          
          <form className="flex-col gap-4" style={{ width: '100%' }} onSubmit={(e) => { e.preventDefault(); setLmsLoggedIn(true); }}>
            <input 
              type="text" 
              className="glass-input" 
              placeholder="Username" 
              value={lmsUsername}
              onChange={e => setLmsUsername(e.target.value)}
              required
            />
            <input 
              type="password" 
              className="glass-input" 
              placeholder="Password" 
              value={lmsPassword}
              onChange={e => setLmsPassword(e.target.value)}
              required
            />
            <button type="submit" className="glass-button" style={{ width: '100%', marginTop: '1rem' }}>
              Secure Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  const courses = [
    { id: 1, title: 'Python Programming', description: 'Master Python from basics to advanced concepts.', icon: '🐍' },
    { id: 2, title: 'Data Structures', description: 'Learn to organize and manage data efficiently.', icon: '🗄️' },
    { id: 3, title: 'Algorithms', description: 'Develop problem-solving skills with core algorithms.', icon: '🧠' },
  ];

  return (
    <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%', paddingTop: '2rem' }}>
      <div className="glass-card student-card" style={{ marginBottom: '2rem' }}>
        <h2>Available Courses</h2>
        <p>Enhance your skills with our curated learning resources.</p>
      </div>

      <div className="flex-center gap-4" style={{ flexWrap: 'wrap', alignItems: 'stretch' }}>
        {courses.map(course => (
          <div key={course.id} className="glass-card student-card flex-col" style={{ flex: '1 1 300px', padding: '2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{course.icon}</div>
            <h3 style={{ marginBottom: '0.5rem', fontSize: '1.5rem' }}>{course.title}</h3>
            <p style={{ flex: 1, marginBottom: '1.5rem' }}>{course.description}</p>
            <button 
              className="glass-button" 
              style={{ width: '100%', background: 'rgba(59, 130, 246, 0.2)', border: '1px solid rgba(59, 130, 246, 0.5)' }}
              onClick={async () => {
                try {
                  // Log LMS activity before navigation
                  await fetch('/api/student/lms-activity', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ studentId: student.id, courseName: course.title })
                  });
                } catch (e) {
                  console.error('Failed to log activity', e);
                }

                if (course.id === 1) {
                  router.push('/student/dashboard/lms/python');
                } else if (course.id === 2) {
                  router.push('/student/dashboard/lms/data-structures');
                } else if (course.id === 3) {
                  router.push('/student/dashboard/lms/algorithms');
                } else {
                  alert('Coming Soon!');
                }
              }}
            >
              Start Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
