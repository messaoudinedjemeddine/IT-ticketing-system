'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NewTicket() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            router.push('/login');
            return;
        }
        setUser(JSON.parse(storedUser));
    }, [router]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/tickets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    creatorId: user.id,
                }),
            });

            if (res.ok) {
                router.push('/dashboard');
            } else {
                alert('Failed to create ticket');
            }
        } catch (err) {
            console.error(err);
            alert('An error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="container" style={{ maxWidth: '600px' }}>
            <Link href="/dashboard" style={{ display: 'inline-block', marginBottom: '1rem', color: 'var(--secondary)' }}>
                ← Back to Dashboard
            </Link>

            <div className="card">
                <h1 className="heading">Create New Ticket</h1>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label className="label">Issue Title</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="e.g. Printer not working"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div>
                        <label className="label">Description</label>
                        <textarea
                            className="input"
                            rows="5"
                            placeholder="Describe the issue in detail..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            required
                            style={{ resize: 'vertical', fontFamily: 'inherit' }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Ticket'}
                    </button>
                </form>
            </div>
        </main>
    );
}
