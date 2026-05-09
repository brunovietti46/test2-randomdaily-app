import React, { useMemo, useEffect } from 'react';
import { ConnectionProvider, WalletProvider, useWallet } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import WalletInfo from './components/WalletInfo.jsx';

const HELIUS_RPC_URL =
  import.meta.env.VITE_HELIUS_RPC_URL ||
  'https://api.devnet.solana.com';

const connectionConfig = {
  commitment: 'confirmed',
  wsEndpoint: '',
};

function useSolflareRecommended() {
  useEffect(() => {
    const STYLE_ID = 'solflare-recommended-styles';
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        .wallet-adapter-modal-list li.solflare-recommended {
          order: -1;
          border: 1px solid rgba(153, 69, 255, 0.4);
          border-radius: 8px;
          background: rgba(153, 69, 255, 0.08);
          position: relative;
        }
        .wallet-adapter-modal-list li.solflare-recommended .wallet-adapter-button {
          font-weight: 600;
        }
        .solflare-recommended-badge {
          display: inline-flex;
          align-items: center;
          background: linear-gradient(135deg, #9945FF, #14F195);
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 4px;
          margin-left: auto;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
      `;
      document.head.appendChild(style);
    }

    function promoteSolflare(modalList) {
      const items = modalList.querySelectorAll('li');
      let solflareItem = null;
      items.forEach((li) => {
        const btn = li.querySelector('.wallet-adapter-button');
        if (btn && btn.textContent?.toLowerCase().includes('solflare')) {
          solflareItem = li;
        }
      });
      if (solflareItem && !solflareItem.classList.contains('solflare-recommended')) {
        modalList.prepend(solflareItem);
        solflareItem.classList.add('solflare-recommended');
        const btn = solflareItem.querySelector('.wallet-adapter-button');
        if (btn && !btn.querySelector('.solflare-recommended-badge')) {
          const badge = document.createElement('span');
          badge.className = 'solflare-recommended-badge';
          badge.textContent = 'Recommended';
          btn.appendChild(badge);
        }
      }
    }

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === 1) {
            const el = node;
            const modalList = el.classList?.contains('wallet-adapter-modal-list')
              ? el
              : el.querySelector?.('.wallet-adapter-modal-list');
            if (modalList) promoteSolflare(modalList);
          }
        }
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
}

function AppContent() {
  useSolflareRecommended();
  const { connected } = useWallet();

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center px-4">
      {/* Background glow effects */}
      <div
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #9945FF 0%, transparent 70%)' }}
      />
      <div
        className="fixed bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #14F195 0%, transparent 70%)' }}
      />

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo / Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #9945FF, #14F195)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"
                  fill="white"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">SolWallet</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Connect your wallet
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Link your Solana wallet to get started.<br />
            Phantom, Solflare and more are supported.
          </p>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl border p-8 shadow-2xl backdrop-blur-sm"
          style={{ backgroundColor: 'rgba(26,26,46,0.8)', borderColor: '#2A2A4A' }}
        >
          {!connected ? (
            <>
              {/* Features list */}
              <ul className="space-y-3 mb-8">
                {[
                  { icon: '🔒', label: 'Non-custodial — you keep your keys' },
                  { icon: '⚡', label: 'Powered by Solana & Helius RPC' },
                  { icon: '👁️', label: 'View your on-chain assets instantly' },
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="text-lg">{f.icon}</span>
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>

              {/* Connect button */}
              <div className="flex justify-center">
                <WalletMultiButton
                  style={{
                    background: 'linear-gradient(135deg, #9945FF, #14F195)',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '700',
                    padding: '14px 32px',
                    height: 'auto',
                    width: '100%',
                    justifyContent: 'center',
                    letterSpacing: '0.3px',
                    boxShadow: '0 0 24px rgba(153, 69, 255, 0.35)',
                    transition: 'all 0.2s ease',
                  }}
                />
              </div>

              <p className="text-center text-xs text-gray-500 mt-4">
                By connecting, you agree to our{' '}
                <span className="text-brand-purple cursor-pointer hover:underline">Terms of Service</span>
              </p>
            </>
          ) : (
            <WalletInfo />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-6">
          Secured by Solana · Powered by Helius
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const wallets = useMemo(() => [], []);

  return (
    <ConnectionProvider endpoint={HELIUS_RPC_URL} config={connectionConfig}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <AppContent />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
