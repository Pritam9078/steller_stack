import React from 'react';
import { useStore } from '../lib/store';
import { Wallet, LogOut } from 'lucide-react';

export const Header: React.FC = () => {
    const { address, connect, disconnect, isConnecting } = useStore();

    const formatAddress = (addr: string) => {
        return `${addr.slice(0, 5)}...${addr.slice(-4)}`;
    };

    return (
        <header className="bg-slate-800 border-b border-slate-700 p-4 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    StellarStake
                </h1>

                {address ? (
                    <div className="flex items-center gap-4">
                        <span className="bg-slate-700 px-4 py-2 rounded-lg text-sm font-mono text-slate-300 hidden sm:inline-block">
                            {formatAddress(address)}
                        </span>
                        <button
                            onClick={disconnect}
                            className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-red-400 transition-colors"
                            title="Disconnect Wallet"
                        >
                            <LogOut size={20} />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={connect}
                        disabled={isConnecting}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
                    >
                        <Wallet size={20} />
                        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
                    </button>
                )}
            </div>
        </header>
    );
};
