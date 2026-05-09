import React, { useState, useEffect } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';

export default function WalletInfo() {
  const { publicKey, wallet } = useWallet();
  const { connection } = useConnection();
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!publicKey) return;

    async function fetchBalance() {
      try {
        setLoading(true);
        const result = await connection.getBalance(publicKey);
        setBalance(result / LAMPORTS_PER_SOL);
      } catch (e) {
        setBalance(null);
      } finally {
        setLoading(false);
      }
    }

    fetchBalance();
    const id = connection.onAccountChange(publicKey, (info) => {
      setBalance(info.lamports / LAMPORTS_PER_SOL);
    });
    return () => connection.removeAccountChangeListener(id);
  }, [publicKey, connection]);

  const shortAddress = publicKey
    ? `${publicKey.toBase58().slice(0, 6)}...${publicKey.toBase58().slice(-4)}`
    : '';

  function copyAddress() {
    if (!publicKey) return;
    navigator.clipboard.writeText(publicKey.toBase58());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Wallet connected badge */}
      <div className="flex items-center gap-2 justify-center">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-pulse" />
        <span className="text-brand-green text-sm font-semibold">Wallet Connected</span>
      </div>

      {/* Wallet icon + name */}
      {wallet && (
        <div className="flex items-center gap-3 justify-center">
          <img
            src={wallet.adapter.icon}
            alt={wallet.adapter.name}
            className="w-8 h-8 rounded-lg"
          />
          <span className="text-white font-semibold">{wallet.adapter.name}</span>
        </div>
      )}

      {/* Address */}
      <div
        className="rounded-xl p-4 flex items-center justify-between gap-3 cursor-pointer group"
        style={{ backgroundColor: 'rgba(42,42,74,0.7)', border: '1px solid #3A3A5E' }}
        onClick={copyAddress}
        title="Click to copy"
      >
        <div>
          <p className="text-xs text-gray-500 mb-1">Wallet Address</p>
          <p className="text-white font-mono text-sm">{shortAddress}</p>
        </div>
        <button className="text-gray-500 group-hover:text-brand-purple transition-colors text-xs shrink-0">
          {copied ? (
            <span className="text-brand-green font-semibold">✓ Copied</span>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          )}
        </button>
      </div>

      {/* Balance */}
      <div
        className="rounded-xl p-5 text-center"
        style={{ backgroundColor: 'rgba(42,42,74,0.7)', border: '1px solid #3A3A5E' }}
      >
        <p className="text-xs text-gray-500 mb-1">SOL Balance</p>
        {loading ? (
          <div className="h-8 w-24 mx-auto rounded-lg bg-gray-700 animate-pulse" />
        ) : balance !== null ? (
          <p
            className="text-3xl font-bold"
            style={{ background: 'linear-gradient(135deg, #9945FF, #14F195)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
          >
            {balance.toFixed(4)} <span className="text-lg">SOL</span>
          </p>
        ) : (
          <p className="text-gray-500 text-sm">Unable to load balance</p>
        )}
      </div>

      {/* Explorer link */}
      {publicKey && (
        <a
          href={`https://solscan.io/account/${publicKey.toBase58()}?cluster=devnet`}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-xs text-gray-500 hover:text-brand-purple transition-colors"
        >
          View on Solscan ↗
        </a>
      )}

      {/* Disconnect button */}
      <div className="flex justify-center pt-2">
        <WalletMultiButton
          style={{
            background: 'rgba(153,69,255,0.12)',
            border: '1px solid rgba(153,69,255,0.4)',
            color: '#9945FF',
            borderRadius: '10px',
            fontSize: '14px',
            fontWeight: '600',
            padding: '10px 24px',
            height: 'auto',
            transition: 'all 0.2s ease',
          }}
        />
      </div>
    </div>
  );
}
