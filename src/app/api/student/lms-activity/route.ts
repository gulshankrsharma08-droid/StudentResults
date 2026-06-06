import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { studentId, courseName } = await req.json();

    if (!studentId || !courseName) {
      return NextResponse.json({ error: 'Missing studentId or courseName' }, { status: 400 });
    }

    const activity = await prisma.lmsActivity.create({
      data: {
        studentId,
        course: courseName,
      },
    });

    return NextResponse.json({ success: true, activity });
  } catch (error) {
    console.error('Error logging LMS activity:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
