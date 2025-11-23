import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { calculatePriority } from '@/utils/smartPriority';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');

        let where = {};
        if (userId) {
            // If userId is provided, check if user is admin or just fetching their own
            // For simplicity, if userId is provided, we fetch tickets for that user
            // If we want to fetch all, we might need an 'admin' flag or check the user role
            // Let's assume if no userId is passed, it returns all (Admin view)
            // Or we can pass 'creatorId' to filter.
            where = { creatorId: parseInt(userId) };
        }

        const tickets = await prisma.ticket.findMany({
            where,
            include: {
                creator: {
                    select: { fullName: true, jobPosition: true, anyDeskId: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(tickets);
    } catch (error) {
        console.error('Error fetching tickets:', error);
        return NextResponse.json({ error: 'Failed to fetch tickets' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const { title, description, creatorId } = await request.json();

        if (!title || !description || !creatorId) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const priority = calculatePriority(title, description);

        const ticket = await prisma.ticket.create({
            data: {
                title,
                description,
                priority,
                creatorId: parseInt(creatorId),
            },
        });

        return NextResponse.json(ticket, { status: 201 });
    } catch (error) {
        console.error('Error creating ticket:', error);
        return NextResponse.json({ error: 'Failed to create ticket' }, { status: 500 });
    }
}
