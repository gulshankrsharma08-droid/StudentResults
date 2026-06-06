import { NextResponse } from 'next/server';
import * as jose from 'jose';

export async function GET() {
  const num1 = Math.floor(Math.random() * 10) + 1; // 1 to 10
  const num2 = Math.floor(Math.random() * 10) + 1; // 1 to 10
  const answer = num1 + num2;

  const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-key-for-admin-login');
  const alg = 'HS256';

  // Sign the answer into a short-lived token
  const token = await new jose.SignJWT({ answer: answer.toString() })
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setExpirationTime('5m') // Valid for 5 minutes
    .sign(secret);

  return NextResponse.json({
    question: `What is ${num1} + ${num2}?`,
    token,
  });
}
