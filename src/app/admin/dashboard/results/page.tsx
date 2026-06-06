import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import * as jose from 'jose';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import ResultsManager from './ResultsManager';

async function getAdminData() {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;

  if (!token) redirect('/admin');

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    await jose.jwtVerify(token, secret);
  } catch (err) {
    redirect('/admin');
  }

  const students = await prisma.student.findMany();
  const semesters = await prisma.semester.findMany();
  const subjects = await prisma.subject.findMany();
  
  return { students, semesters, subjects };
}

export default async function ResultsPage() {
  const { students, semesters, subjects } = await getAdminData();

  return (
    <main className="flex-col" style={{ minHeight: '100vh' }}>
      <header className="glass-card" style={{ borderRadius: 0, padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="flex-center gap-2">
          <Link href="/admin/dashboard" style={{ color: 'var(--text-secondary)' }}>&larr; Back</Link>
          <h1 style={{ margin: 0, fontSize: '1.5rem', background: 'none', WebkitTextFillColor: 'initial', color: 'var(--text-primary)' }}>
            Manage Results
          </h1>
        </div>
      </header>

      <div className="container animate-fade-in" style={{ flex: 1, width: '100%', paddingTop: '2rem' }}>
        <ResultsManager students={students} semesters={semesters} subjects={subjects} />
      </div>
    </main>
  );
}
