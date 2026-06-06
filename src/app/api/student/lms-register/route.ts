import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import * as jose from 'jose';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('student_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);

    const studentId = payload.id as string;

    await prisma.student.update({
      where: { id: studentId },
      data: { lmsRegistered: true },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error registering for LMS:', error);
    return NextResponse.json({ error: 'Failed to register for LMS' }, { status: 500 });
  }
}
