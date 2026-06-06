import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import * as jose from 'jose';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

async function getAdminData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;

  if (!token) {
    redirect('/admin');
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    await jose.jwtVerify(token, secret);
  } catch (err) {
    redirect('/admin');
  }

  const admins = await prisma.admin.findMany();
  const lecturers = await prisma.lecturer.findMany();
  const students = await prisma.student.findMany({ include: { results: true } });
  const semesters = await prisma.semester.findMany();
  const subjects = await prisma.subject.findMany();
  const lmsActivities = await prisma.lmsActivity.findMany({
    include: { student: true },
    orderBy: { loginTime: 'desc' },
    take: 50,
  });

  return { admins, lecturers, students, semesters, subjects, lmsActivities };
}

export default async function AdminDashboard() {
  const { admins, lecturers, students, semesters, subjects, lmsActivities } = await getAdminData();

  return (
    <main className="flex-col" style={{ minHeight: '100vh' }}>
      <header className="glass-card" style={{ borderRadius: 0, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-primary)' }}>
          Admin Dashboard
        </h1>
        <div className="flex-center gap-2">
          <Link href="/admin/dashboard/results" className="glass-button" style={{ background: 'var(--success)' }}>
            Manage Results
          </Link>
          <form action="/api/admin/logout" method="POST">
            <button type="submit" className="glass-button" style={{ background: 'var(--danger)', padding: '0.5rem 1rem' }}>
              Logout
            </button>
          </form>
        </div>
      </header>

      <div className="container animate-fade-in flex-col gap-4" style={{ flex: 1, width: '100%' }}>
        <div className="glass-card">
          <h2>Students ({students.length})</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                  <th style={{ padding: '1rem' }}>ID</th>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>DOB</th>
                  <th style={{ padding: '1rem' }}>Results Count</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.91)' }}>
                    <td style={{ padding: '1rem' }}>{student.studentId}</td>
                    <td style={{ padding: '1rem' }}>{student.name}</td>
                    <td style={{ padding: '1rem' }}>{student.dob || 'N/A'}</td>
                    <td style={{ padding: '1rem' }}>{student.results.length}</td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: '1rem', textAlign: 'center' }}>No students found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex-col gap-4" style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          <div className="glass-card" style={{ flex: '1 1 300px' }}>
            <h2>Admins ({admins.length})</h2>
            <ul style={{ listStyle: 'none', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {admins.map((adm) => (
                <li key={adm.id} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                  <strong>{adm.username}</strong>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card" style={{ flex: '1 1 300px' }}>
            <h2>Lecturers ({lecturers.length})</h2>
            <ul style={{ listStyle: 'none', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {lecturers.map((lec) => (
                <li key={lec.id} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                  <strong>{lec.username}</strong> - {lec.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card" style={{ flex: '1 1 300px' }}>
            <h2>Semesters ({semesters.length})</h2>
            <ul style={{ listStyle: 'none', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {semesters.map((sem) => (
                <li key={sem.id} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                  {sem.name}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card" style={{ flex: '1 1 300px' }}>
            <h2>Subjects ({subjects.length})</h2>
            <ul style={{ listStyle: 'none', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {subjects.map((sub) => (
                <li key={sub.id} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                  <strong>{sub.code}</strong> - {sub.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="glass-card" style={{ marginTop: '1rem' }}>
          <h2>LMS Portal Management</h2>
          <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Students registered for the Learning Management System: {students.filter(s => s.lmsRegistered).length}
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                  <th style={{ padding: '1rem' }}>Student ID</th>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>LMS Status</th>
                </tr>
              </thead>
              <tbody>
                {students.filter(s => s.lmsRegistered).map((student) => (
                  <tr key={student.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <td style={{ padding: '1rem' }}>{student.studentId}</td>
                    <td style={{ padding: '1rem' }}>{student.name}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>Registered</span>
                    </td>
                  </tr>
                ))}
                {students.filter(s => s.lmsRegistered).length === 0 && (
                  <tr>
                    <td colSpan={3} style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No students registered for LMS yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Recent Course Activity</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                  <th style={{ padding: '1rem' }}>Student ID</th>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>Course Accessed</th>
                  <th style={{ padding: '1rem' }}>Time</th>
                </tr>
              </thead>
              <tbody>
                {lmsActivities.map((activity) => (
                  <tr key={activity.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <td style={{ padding: '1rem' }}>{activity.student.studentId}</td>
                    <td style={{ padding: '1rem' }}>{activity.student.name}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: '#60a5fa', background: 'rgba(59, 130, 246, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>{activity.course}</span>
                    </td>
                    <td style={{ padding: '1rem' }}>{new Date(activity.loginTime).toLocaleString()}</td>
                  </tr>
                ))}
                {lmsActivities.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No recent LMS activity.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
