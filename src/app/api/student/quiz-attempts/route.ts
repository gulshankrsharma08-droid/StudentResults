import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import * as jose from 'jose';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('student_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);
    const studentId = payload.id as string;

    const { searchParams } = new URL(req.url);
    const topic = searchParams.get('topic');

    let attempts;
    if (topic) {
      attempts = await prisma.quizAttempt.findMany({
        where: { studentId, topic },
        orderBy: { attemptedAt: 'desc' },
      });
    } else {
      attempts = await prisma.quizAttempt.findMany({
        where: { studentId },
        orderBy: { attemptedAt: 'desc' },
      });
    }

    return NextResponse.json(attempts);
  } catch (error) {
    console.error('Failed to fetch quiz attempts:', error);
    return NextResponse.json({ error: 'Failed to fetch quiz attempts' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('student_token')?.value;

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const { payload } = await jose.jwtVerify(token, secret);
    const studentId = payload.id as string;

    const body = await req.json();
    const { topic, score, totalQuestions } = body;

    if (!topic || score === undefined || !totalQuestions) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const attempt = await prisma.quizAttempt.create({
      data: {
        studentId,
        topic,
        score,
        totalQuestions,
      },
    });

    return NextResponse.json(attempt, { status: 201 });
  } catch (error) {
    console.error('Failed to save quiz attempt:', error);
    return NextResponse.json({ error: 'Failed to save quiz attempt' }, { status: 500 });
  }
}
