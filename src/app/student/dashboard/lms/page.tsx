import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import * as jose from 'jose';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import ClientLmsPortal from './ClientLmsPortal';

async function getStudentLmsData() {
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
  });

  if (!student) redirect('/student');

  return { student };
}

export default async function StudentLMSPortal() {
  const { student } = await getStudentLmsData();

  return (
    <main className="flex-col student-portal-bg" style={{ minHeight: '100vh' }}>
      <header className="glass-card" style={{ borderRadius: 0, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#000000', borderBottom: '1px solid #333' }}>
        <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'none', WebkitTextFillColor: 'initial', color: '#ffffff' }}>
          Learning Management System
        </h1>
        <div className="flex-center gap-2">
          <Link href="/student/dashboard" className="glass-button" style={{ background: '#3b82f6', padding: '0.5rem 1rem', color: '#fff', textDecoration: 'none' }}>
            Back to Dashboard
          </Link>
        </div>
      </header>

      <ClientLmsPortal student={student} />
    </main>
  );
}
