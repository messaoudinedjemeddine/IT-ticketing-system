import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendEmail } from '@/lib/email';

export async function PATCH(request, { params }) {
    try {
        const { id } = params;
        const { status } = await request.json();

        if (!status) {
            return NextResponse.json({ error: 'Status is required' }, { status: 400 });
        }

        const ticket = await prisma.ticket.update({
            where: { id: parseInt(id) },
            data: { status },
            include: { creator: true },
        });

        if (status === 'CLOSED' && ticket.creator.email) {
            await sendEmail(
                ticket.creator.email,
                `Ticket #${ticket.id} Resolved`,
                `Hello ${ticket.creator.fullName},\n\nYour ticket "${ticket.title}" has been marked as CLOSED.\n\nDescription: ${ticket.description}\n\nIf you still have issues, please open a new ticket.\n\nBest regards,\nIT Support`
            );
        }

        return NextResponse.json(ticket);
    } catch (error) {
        console.error('Error updating ticket:', error);
        return NextResponse.json({ error: 'Failed to update ticket' }, { status: 500 });
    }
}
