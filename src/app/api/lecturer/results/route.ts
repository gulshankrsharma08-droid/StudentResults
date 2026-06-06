import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import * as jose from 'jose';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('lecturer_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);
    const lecturerId = payload.id as string;

    const { studentId, semesterId, subjectId, marks, grade } = await request.json();

    if (!studentId || !semesterId || !subjectId || marks === undefined || !grade) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const subject = await prisma.subject.findUnique({ where: { id: subjectId } });
    if (!subject || subject.lecturerId !== lecturerId) {
      return NextResponse.json({ error: 'Unauthorized for this subject' }, { status: 403 });
    }

    const existingResult = await prisma.result.findFirst({
      where: {
        studentId,
        semesterId,
        subjectId,
      }
    });

    if (existingResult) {
      const updated = await prisma.result.update({
        where: { id: existingResult.id },
        data: { marks, grade },
      });
      return NextResponse.json({ success: true, result: updated });
    }

    const newResult = await prisma.result.create({
      data: {
        studentId,
        semesterId,
        subjectId,
        marks,
        grade,
      },
    });

    return NextResponse.json({ success: true, result: newResult });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
