import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.redirect(new URL('/student', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  
  response.cookies.delete('student_token');

  return response;
}
