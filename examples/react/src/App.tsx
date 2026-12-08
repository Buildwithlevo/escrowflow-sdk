import { useWalletSession } from 'escrowflow-sdk/react';
import { DeliverableUpload } from './DeliverableUpload';
import './App.css';

const apiUrl = import.meta.env.VITE_TRUSTFLOW_API_URL ?? 'http://localhost:3000';

export default function App() {
  const { session, status, error, signIn, signOut, isExpiringSoon } = useWalletSession({ apiUrl });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.25)', padding: '0.85rem 1.5rem' }}>
        <nav style={{ maxWidth: '720px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <strong style={{ fontSize: '1.1rem', letterSpacing: '-0.02em' }}>◆ EscrowFlow</strong>
          <a
            href="https://github.com/Buildwithlevo/escrowflow-sdk"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: '0.9rem', opacity: 0.8 }}
          >
            GitHub
          </a>
        </nav>
      </header>
      <main className="App" style={{ flex: 1 }}>
        <h1>EscrowFlow wallet session</h1>
        <p>Status: {status}</p>
        {session ? (
          <>
            <p>Signed in as {session.address}</p>
            <p>Expires at {new Date(session.expiresAt).toLocaleTimeString()}</p>
            {isExpiringSoon && <p>Your session is expiring soon.</p>}
            <button onClick={() => void signOut()}>Sign out</button>
          </>
        ) : (
          <button disabled={status === 'signingIn'} onClick={() => void signIn().catch(() => {})}>
            {status === 'signingIn' ? 'Signing in…' : 'Sign in with Freighter'}
          </button>
        )}
        {error && <p role="alert">{error.message}</p>}
        <DeliverableUpload />
      </main>
      <footer style={{ borderTop: '1px solid rgba(148, 163, 184, 0.25)', padding: '1rem 1.5rem', textAlign: 'center', fontSize: '0.85rem', opacity: 0.75 }}>
        EscrowFlow · Soroban Escrow SDK &amp; React Console · MIT License
      </footer>
    </div>
  );
}
