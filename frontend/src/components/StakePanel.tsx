import React, { useState } from 'react';
import { useStore, kit } from '../lib/store';
import { ArrowDownCircle, ArrowUpCircle, Gift } from 'lucide-react';
import { Contract, nativeToScVal, Networks, TransactionBuilder, rpc, xdr, Address } from '@stellar/stellar-sdk';

const CONTRACT_ID = import.meta.env.VITE_CONTRACT_ID || "CB5OTHXG6G5HRSZGFAIXZNBJJHSXMFKH5DB4WKYTGWSUKO4KCKUT2ZDS";
const SERVER_URL = "https://soroban-testnet.stellar.org";

export const StakePanel: React.FC = () => {
    const { address, txStatus, xlmBalance, setTxStatus } = useStore();
    const [amount, setAmount] = useState('');

    const submitTx = async (opName: string, args: xdr.ScVal[]) => {
        if (!address) return;
        try {
            setTxStatus('submitting');
            const server = new rpc.Server(SERVER_URL);
            const account = await server.getAccount(address);

            const contract = new Contract(CONTRACT_ID);
            const tx = new TransactionBuilder(account, { fee: "1000", networkPassphrase: Networks.TESTNET })
                .addOperation(contract.call(opName, ...args))
                .setTimeout(30)
                .build();

            const preparedTx = await server.prepareTransaction(tx);
            setTxStatus('pending');
            const signedXdr = await kit.signTransaction(preparedTx.toXDR(), { networkPassphrase: Networks.TESTNET });

            setTxStatus('submitting', 'Sending to network...');
            const finalXdr = typeof signedXdr === 'string' ? signedXdr : signedXdr.signedTxXdr;
            const signedTx = TransactionBuilder.fromXDR(finalXdr, Networks.TESTNET);
            const sendResp = await server.sendTransaction(signedTx as any);

            if (sendResp.status === 'ERROR') {
                console.error("Tx error response:", sendResp);
                throw new Error("Transaction failed");
            }

            // Poll for status
            let status = await server.getTransaction(sendResp.hash);
            while (status.status === 'NOT_FOUND') {
                await new Promise(r => setTimeout(r, 2000));
                status = await server.getTransaction(sendResp.hash);
            }

            if (status.status === 'SUCCESS') {
                setTxStatus('success', sendResp.hash);
            } else {
                setTxStatus('failed', sendResp.hash);
            }

            // Refresh balances
            useStore.getState().fetchBalances(address);
        } catch (error) {
            console.error(error);
            setTxStatus('failed');
        } finally {
            setTimeout(() => setTxStatus('idle'), 5000);
        }
    };

    const handleStake = async () => {
        if (!amount || !address) return;
        const amountStroops = BigInt(Math.floor(parseFloat(amount) * 1e7));
        await submitTx('stake', [
            new Address(address).toScVal(),
            nativeToScVal(amountStroops, { type: 'i128' })
        ]);
        setAmount('');
    };

    const handleUnstake = async () => {
        if (!amount || !address) return;
        const amountStroops = BigInt(Math.floor(parseFloat(amount) * 1e7));
        await submitTx('unstake', [
            new Address(address).toScVal(),
            nativeToScVal(amountStroops, { type: 'i128' })
        ]);
        setAmount('');
    };

    const handleClaim = async () => {
        if (!address) return;
        await submitTx('claim_rewards', [
            new Address(address).toScVal()
        ]);
    };

    const isPending = txStatus === 'submitting' || txStatus === 'pending';

    return (
        <div className="bg-slate-800 rounded-xl p-6 shadow-xl border border-slate-700/50">
            <h2 className="text-xl font-semibold mb-6">Manage Stake</h2>

            <div className="mb-6">
                <label className="block text-sm text-slate-400 mb-2">Amount (XLM)</label>
                <div className="relative">
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        disabled={isPending || !address}
                        placeholder="0.0"
                        className="w-full bg-slate-900 border border-slate-700 rounded-lg py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all font-mono"
                    />
                    <button
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-400 hover:text-blue-300 font-medium disabled:opacity-50"
                        disabled={isPending || !address}
                        onClick={() => setAmount(xlmBalance)}
                    >
                        MAX
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <button
                    onClick={handleStake}
                    disabled={!address || !amount || isPending}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-medium transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ArrowDownCircle size={18} /> Stake
                </button>

                <button
                    onClick={handleUnstake}
                    disabled={!address || !amount || isPending}
                    className="flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-600 text-white p-3 rounded-lg font-medium transition-all focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ArrowUpCircle size={18} /> Unstake
                </button>
            </div>

            <button
                onClick={handleClaim}
                disabled={!address || isPending}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white p-3 rounded-lg font-medium transition-all focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Gift size={18} /> Claim Rewards
            </button>

            {/* Transaction Status Area */}
            {txStatus !== 'idle' && (
                <div className={`mt-6 p-4 rounded-lg text-sm flex items-center justify-between ${txStatus === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
                    txStatus === 'failed' ? 'bg-red-500/10 border border-red-500/20 text-red-400' :
                        'bg-blue-500/10 border border-blue-500/20 text-blue-400'
                    }`}>
                    <span className="flex items-center gap-2">
                        {txStatus === 'submitting' && <span className="animate-spin rounded-full h-4 w-4 border-2 border-blue-400 border-t-transparent"></span>}
                        {txStatus === 'pending' && <span className="animate-pulse">Waiting for confirmation...</span>}
                        {txStatus === 'submitting' && 'Confirm in wallet...'}
                        {txStatus === 'success' && 'Transaction Successful!'}
                        {txStatus === 'failed' && 'Transaction Failed.'}
                    </span>
                </div>
            )}
        </div>
    );
};
