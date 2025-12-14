import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'לא מאומת' }, { status: 401 });
    }

    // Find member with all related data
    const member = await prisma.member.findUnique({
      where: { id },
      include: {
        user: {
          include: {
            accounts: true,
            sessions: true,
          },
        },
        eventRegistrations: true,
        emailPreferences: true,
      },
    });

    if (!member) {
      return NextResponse.json({ error: 'חבר לא נמצא' }, { status: 404 });
    }

    // Prevent deleting yourself (if you're an admin who is also a member)
    if (member.user && member.user.id === session.user.id) {
      return NextResponse.json(
        { error: 'לא ניתן למחוק את החשבון שלך עצמך' },
        { status: 400 }
      );
    }

    // Delete verification tokens for this email (if any exist)
    await prisma.verificationToken.deleteMany({
      where: {
        identifier: member.email,
      },
    });

    // Delete Member record
    // This will cascade delete:
    // - EventRegistrations (onDelete: Cascade)
    // - EmailPreferences (onDelete: Cascade)
    await prisma.member.delete({
      where: { id },
    });

    // If User account exists, delete it
    // This will cascade delete:
    // - Accounts (onDelete: Cascade)
    // - Sessions (onDelete: Cascade)
    // - Member relation (already deleted above, but safe to check)
    if (member.user) {
      await prisma.user.delete({
        where: { id: member.user.id },
      });
    }

    return NextResponse.json({ message: 'חבר נמחק בהצלחה' });
  } catch (error) {
    console.error('Error deleting member:', error);
    return NextResponse.json({ error: 'שגיאה במחיקת חבר' }, { status: 500 });
  }
}
