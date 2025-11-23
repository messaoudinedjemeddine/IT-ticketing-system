import Link from 'next/link';

export default function Docs() {
    return (
        <main className="container">
            <Link href="/dashboard" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--secondary)' }}>
                ← Back to Dashboard
            </Link>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <h1 className="heading">System Documentation</h1>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Getting Started</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        Welcome to the IT Ticketing System. This platform allows you to report IT issues and track their status.
                    </p>
                    <ul style={{ paddingLeft: '1.5rem', color: '#cbd5e1' }}>
                        <li><strong>Register:</strong> Create an account with your Full Name, Job Position, and AnyDesk ID.</li>
                        <li><strong>Login:</strong> Access your dashboard using your credentials.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>Creating Tickets</h2>
                    <p style={{ marginBottom: '1rem' }}>
                        To report an issue, click the <strong>+ New Ticket</strong> button on your dashboard.
                    </p>
                    <p style={{ marginBottom: '1rem' }}>
                        <strong>Smart Priority System:</strong> The system automatically assigns a priority level based on your description.
                    </p>
                    <div style={{ display: 'grid', gap: '0.5rem', gridTemplateColumns: 'auto 1fr' }}>
                        <span className="badge badge-HIGH">HIGH</span>
                        <span>Issues involving servers, security, critical failures, or outages.</span>

                        <span className="badge badge-MEDIUM">MEDIUM</span>
                        <span>Performance issues, bugs, wifi problems, or access errors.</span>

                        <span className="badge badge-LOW">LOW</span>
                        <span>General inquiries and minor issues.</span>
                    </div>
                </section>

                <section>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>For IT Support</h2>
                    <p>
                        Support staff can view all tickets on the dashboard.
                        Click the <strong>AnyDesk ID</strong> on a ticket to instantly copy it to your clipboard for remote support.
                    </p>
                </section>
            </div>
        </main>
    );
}
