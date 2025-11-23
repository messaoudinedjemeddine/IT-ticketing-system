import Link from 'next/link';

export default function Home() {
  return (
    <main className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
      <h1 className="heading" style={{ fontSize: '4rem', marginBottom: '1rem' }}>IT Support Portal</h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '3rem', maxWidth: '600px' }}>
        The smart, efficient way to manage your IT requests.
        Track tickets, get support, and get back to work.
      </p>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link href="/login" className="btn btn-primary">
          Login
        </Link>
        <Link href="/register" className="btn btn-secondary">
          Register Account
        </Link>
      </div>
    </main>
  );
}
