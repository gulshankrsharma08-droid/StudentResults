import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import * as jose from 'jose';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ClientDashboard from './ClientDashboard';

async function getStudentData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('student_token')?.value;

  if (!token) {
    redirect('/student');
  }

  let studentPayload;
  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);
    studentPayload = payload;
  } catch (err) {
    redirect('/student');
  }

  const student = await prisma.student.findUnique({
    where: { id: studentPayload.id as string },
    include: {
      results: {
        include: {
          subject: true,
          semester: true,
        },
      },
    },
  });

  if (!student) redirect('/student');

  const semesters = await prisma.semester.findMany();

  return { student, semesters };
}

export default async function StudentDashboard() {
  const { student, semesters } = await getStudentData();

  return (
    <main className="flex-col student-portal-bg" style={{ minHeight: '100vh' }}>
      <header className="glass-card" style={{ borderRadius: 0, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-primary)' }}>
          Welcome, {student.name}
        </h1>
        <div className="flex-center gap-2">
          <Link href="/student/dashboard/lms" className="glass-button" style={{ background: '#3b82f6', padding: '0.5rem 1rem', color: '#fff', textDecoration: 'none' }}>
            LMS Portal
          </Link>
          <span style={{ color: '#a1a1aa', marginLeft: '1rem', marginRight: '1rem' }}>ID: {student.studentId}</span>
          <form action="/api/student/logout" method="POST">
            <button type="submit" className="glass-button" style={{ background: '#ef4444', padding: '0.5rem 1rem', color: '#fff' }}>
              Logout
            </button>
          </form>
        </div>
      </header>

      <ClientDashboard student={student} semesters={semesters} />
    </main>
  );
}
