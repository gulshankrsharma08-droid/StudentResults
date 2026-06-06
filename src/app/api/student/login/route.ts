import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import * as jose from 'jose';

export async function POST(request: Request) {
  try {
    const { studentId, dob, captchaAnswer, captchaToken } = await request.json();

    if (!studentId) {
      return NextResponse.json({ error: 'Student ID is required' }, { status: 400 });
    }

    if (!captchaAnswer || !captchaToken) {
      return NextResponse.json({ error: 'CAPTCHA is required' }, { status: 400 });
    }

    // Verify CAPTCHA
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
      const { payload } = await jose.jwtVerify(captchaToken, secret);
      
      if (payload.answer !== captchaAnswer.trim()) {
        return NextResponse.json({ error: 'Incorrect CAPTCHA answer' }, { status: 400 });
      }
    } catch (err) {
      return NextResponse.json({ error: 'CAPTCHA expired or invalid' }, { status: 400 });
    }

    const student = await prisma.student.findUnique({
      where: { studentId },
    });

    if (!student) {
      return NextResponse.json({ error: 'Invalid Student ID' }, { status: 401 });
    }

    if (student.dob && student.dob !== dob) {
      return NextResponse.json({ error: 'Invalid Date of Birth' }, { status: 401 });
    }

    const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
    const alg = 'HS256';

    const jwt = await new jose.SignJWT({ id: student.id, studentId: student.studentId, role: 'student' })
      .setProtectedHeader({ alg })
      .setIssuedAt()
      .setExpirationTime('24h')
      .sign(secret);

    const response = NextResponse.json({ success: true });
    
    response.cookies.set({
      name: 'student_token',
      value: jwt,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
