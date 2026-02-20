import React from 'react';
import { useStore } from '../lib/store';
import { Coins, Layers, PiggyBank, Award } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { sstBalance, totalStaked, userStaked, pendingRewards, address } = useStore();

    if (!address) {
        return (
            <div className="bg-slate-800 rounded-xl p-8 text-center border border-slate-700/50 shadow-xl">
                <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Layers size={32} className="text-slate-400" />
                </div>
                <h2 className="text-xl font-semibold mb-2">Connect Your Wallet</h2>
                <p className="text-slate-400">Please connect your Freighter or xBull wallet to start staking SST tokens.</p>
            </div>
        );
    }

    const stats = [
        { label: 'Your Wallet Balance', value: `${sstBalance} SST`, icon: Coins, color: 'text-blue-400', bg: 'bg-blue-400/10' },
        { label: 'Total Staked (TVL)', value: `${totalStaked} SST`, icon: Layers, color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
        { label: 'Your Staked Amount', value: `${userStaked} SST`, icon: PiggyBank, color: 'text-purple-400', bg: 'bg-purple-400/10' },
        { label: 'Pending Rewards', value: `${pendingRewards} SST`, icon: Award, color: 'text-green-400', bg: 'bg-green-400/10' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
                <div key={idx} className="bg-slate-800 rounded-xl p-6 border border-slate-700/50 shadow-lg flex items-center gap-4 transition-transform hover:-translate-y-1 duration-300">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.bg}`}>
                        <stat.icon size={24} className={stat.color} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">{stat.label}</p>
                        <p className="text-xl font-bold text-white">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};
