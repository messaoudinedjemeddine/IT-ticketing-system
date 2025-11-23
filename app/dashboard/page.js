'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaCopy, FaCheck, FaSignOutAlt, FaPlus } from 'react-icons/fa';

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [filteredTickets, setFilteredTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('ALL'); // ALL, OPEN, IN_PROGRESS, CLOSED
    const [searchQuery, setSearchQuery] = useState('');
    const [copiedId, setCopiedId] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            router.push('/login');
            return;
        }
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        fetch('/api/tickets')
            .then(res => res.json())
            .then(data => {
                setTickets(data);
                setFilteredTickets(data);
                setLoading(false);
            })
            .catch(err => setLoading(false));
    }, [router]);

    useEffect(() => {
        let result = tickets;

        // Filter by Tab
        if (activeTab !== 'ALL') {
            result = result.filter(t => t.status === activeTab);
        }

        // Filter by Search
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter(t =>
                t.title.toLowerCase().includes(lowerQuery) ||
                t.description.toLowerCase().includes(lowerQuery) ||
                t.creator.fullName.toLowerCase().includes(lowerQuery)
            );
        }

        setFilteredTickets(result);
    }, [tickets, activeTab, searchQuery]);

    const copyAnyDesk = (id) => {
        if (!id) return;
        navigator.clipboard.writeText(id);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const updateStatus = async (ticketId, newStatus) => {
        // Optimistic update
        const updatedTickets = tickets.map(t =>
            t.id === ticketId ? { ...t, status: newStatus } : t
        );
        setTickets(updatedTickets);

        try {
            await fetch(`/api/tickets/${ticketId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
        } catch (error) {
            console.error('Failed to update status', error);
            // Revert if failed (omitted for brevity)
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    const tabs = [
        { id: 'ALL', label: 'Overview' },
        { id: 'OPEN', label: 'Open' },
        { id: 'IN_PROGRESS', label: 'In Progress' },
        { id: 'CLOSED', label: 'Solved' },
    ];

    return (
        <main className="container">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 className="heading" style={{ marginBottom: '0.5rem', fontSize: '2rem' }}>Dashboard</h1>
                    <p style={{ color: 'var(--secondary)' }}>
                        Welcome back, <span style={{ color: 'var(--primary)', fontWeight: '600' }}>{user?.fullName}</span>
                        {user?.role === 'ADMIN' && <span className="badge badge-HIGH" style={{ marginLeft: '0.5rem' }}>ADMIN</span>}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <Link href="/tickets/new" className="btn btn-primary">
                        <FaPlus /> New Ticket
                    </Link>
                    <button onClick={() => { localStorage.removeItem('user'); router.push('/login'); }} className="btn btn-secondary">
                        <FaSignOutAlt /> Logout
                    </button>
                </div>
            </div>

            {/* Controls */}
            <div className="card" style={{ marginBottom: '2rem', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                    {/* Tabs */}
                    <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(15, 23, 42, 0.5)', padding: '0.25rem', borderRadius: '0.5rem' }}>
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    borderRadius: '0.375rem',
                                    border: 'none',
                                    background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                                    color: activeTab === tab.id ? '#0f172a' : 'var(--secondary)',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                }}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                        <FaSearch style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--secondary)' }} />
                        <input
                            type="text"
                            placeholder="Search tickets..."
                            className="input"
                            style={{ marginBottom: 0, paddingLeft: '2.5rem' }}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Ticket Grid */}
            <motion.div
                layout
                style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
            >
                <AnimatePresence>
                    {filteredTickets.map(ticket => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            key={ticket.id}
                            className="card"
                            style={{ display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <span className={`badge badge-${ticket.priority}`}>{ticket.priority}</span>
                                    <span className={`badge badge-${ticket.status}`}>{ticket.status.replace('_', ' ')}</span>
                                </div>
                                <span style={{ fontSize: '0.8rem', color: 'var(--secondary)' }}>{new Date(ticket.createdAt).toLocaleDateString()}</span>
                            </div>

                            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '0.5rem', lineHeight: '1.3' }}>{ticket.title}</h3>
                            <p style={{ color: '#cbd5e1', marginBottom: '1.5rem', fontSize: '0.95rem', flexGrow: 1 }}>{ticket.description}</p>

                            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1rem', marginTop: 'auto' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '2rem', height: '2rem', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0f172a', fontWeight: 'bold' }}>
                                            {ticket.creator?.fullName.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: '600', color: 'var(--foreground)' }}>{ticket.creator?.fullName}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>{ticket.creator?.jobPosition}</div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                                    {ticket.creator?.anyDeskId ? (
                                        <button
                                            onClick={() => copyAnyDesk(ticket.creator.anyDeskId)}
                                            className="btn-secondary"
                                            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '0.5rem' }}
                                            title="Copy AnyDesk ID"
                                        >
                                            {copiedId === ticket.creator.anyDeskId ? <FaCheck color="var(--success)" /> : <FaCopy />}
                                            {ticket.creator.anyDeskId}
                                        </button>
                                    ) : <span></span>}

                                    {/* Admin Actions */}
                                    {user?.role === 'ADMIN' && (
                                        <select
                                            value={ticket.status}
                                            onChange={(e) => updateStatus(ticket.id, e.target.value)}
                                            style={{
                                                background: 'rgba(15, 23, 42, 0.5)',
                                                color: 'var(--foreground)',
                                                border: '1px solid var(--card-border)',
                                                padding: '0.4rem',
                                                borderRadius: '0.5rem',
                                                fontSize: '0.8rem',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <option value="OPEN">Open</option>
                                            <option value="IN_PROGRESS">In Progress</option>
                                            <option value="CLOSED">Solved</option>
                                        </select>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {filteredTickets.length === 0 && (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--secondary)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.5 }}>🎉</div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No tickets found</h3>
                        <p>Try adjusting your filters or search query.</p>
                    </div>
                )}
            </motion.div>
        </main>
    );
}
