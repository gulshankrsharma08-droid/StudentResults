import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import * as jose from 'jose';
import { prisma } from '@/lib/prisma';
import LecturerResultsManager from './LecturerResultsManager';

async function getLecturerData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('lecturer_token')?.value;

  if (!token) {
    redirect('/lecturer');
  }

  let lecturerId = '';
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);
    lecturerId = payload.id as string;
  } catch (err) {
    redirect('/lecturer');
  }

  const lecturer = await prisma.lecturer.findUnique({ where: { id: lecturerId } });
  const students = await prisma.student.findMany({ include: { results: true } });
  const semesters = await prisma.semester.findMany();
  
  // Only fetch subjects assigned to this lecturer
  const subjects = await prisma.subject.findMany({
    where: { lecturerId: lecturerId }
  });
  
  return { lecturer, students, semesters, subjects };
}

export default async function LecturerDashboard() {
  const { lecturer, students, semesters, subjects } = await getLecturerData();

  return (
    <main className="flex-col" style={{ minHeight: '100vh' }}>
      <header className="glass-card" style={{ borderRadius: 0, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(168, 85, 247, 0.4)' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'none', WebkitTextFillColor: 'initial', color: '#c084fc' }}>
          Lecturer Dashboard - {lecturer?.name}
        </h1>
        <div className="flex-center gap-2">
          <form action="/api/lecturer/logout" method="POST">
            <button type="submit" className="glass-button" style={{ background: 'var(--danger)', padding: '0.5rem 1rem' }}>
              Logout
            </button>
          </form>
        </div>
      </header>

      <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%' }}>
        
        <div className="flex-col gap-4" style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <div className="glass-card" style={{ flex: '1 1 300px', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
            <h2 style={{ color: '#c084fc' }}>Your Assigned Subjects ({subjects.length})</h2>
            <ul style={{ listStyle: 'none', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {subjects.length === 0 && (
                <li style={{ color: 'var(--text-secondary)' }}>You have no assigned subjects.</li>
              )}
              {subjects.map((sub) => (
                <li key={sub.id} style={{ padding: '0.75rem', background: 'rgba(168, 85, 247, 0.05)', borderRadius: '8px', border: '1px solid rgba(168, 85, 247, 0.1)' }}>
                  <strong>{sub.code}</strong> - {sub.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {subjects.length > 0 ? (
          <LecturerResultsManager students={students} semesters={semesters} subjects={subjects} />
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
            <h2>No subjects assigned</h2>
            <p>You cannot manage results until an admin assigns subjects to you.</p>
          </div>
        )}

      </div>
    </main>
  );
}
