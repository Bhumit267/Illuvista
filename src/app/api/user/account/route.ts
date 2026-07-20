import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';
import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';

// Force dynamic rendering since this route uses cookies
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function DELETE() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // Delete user
        const user = await User.findByIdAndDelete(session.userId);
        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Clear auth cookie
        const response = NextResponse.json({
            message: 'Account deleted successfully',
        });
        response.cookies.set('auth-token', '', { expires: new Date(0) });

        return response;
    } catch (error: any) {
        console.error('Account deletion error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
