import { NextResponse } from 'next/server';

// Force dynamic rendering since this route uses cookies
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST() {
    const response = NextResponse.json(
        { message: 'Logged out successfully' },
        { status: 200 }
    );

    // Clear cookie
    response.cookies.set('auth-token', '', {
        httpOnly: true,
        expires: new Date(0),
        path: '/',
    });

    return response;
}
