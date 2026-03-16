import { create } from 'zustand';
import { StellarWalletsKit, WalletNetwork, allowAllModules } from '@creit.tech/stellar-wallets-kit';

interface AppState {
    address: string | null;
    xlmBalance: string;
    totalStaked: string;
    userStaked: string;
    pendingRewards: string;
    isConnecting: boolean;
    txStatus: 'idle' | 'submitting' | 'pending' | 'success' | 'failed';
    txHash: string | null;

    connect: () => Promise<void>;
    disconnect: () => void;
    setTxStatus: (status: AppState['txStatus'], hash?: string | null) => void;
    fetchBalances: (publicKey: string) => Promise<void>;
    updateBalances: (xlm: string, total: string, userStaked: string, pending: string) => void;
}

export const kit = new StellarWalletsKit({
    network: WalletNetwork.TESTNET,
    modules: allowAllModules(),
});

export const useStore = create<AppState>((set) => ({
    address: null,
    xlmBalance: "0",
    totalStaked: "0",
    userStaked: "0",
    pendingRewards: "0",
    isConnecting: false,
    txStatus: 'idle',
    txHash: null,

    connect: async () => {
        try {
            set({ isConnecting: true });
            await kit.openModal({
                onWalletSelected: async (option) => {
                    kit.setWallet(option.id);
                    const { address: publicKey } = await kit.getAddress();
                    set({ address: publicKey, isConnecting: false });

                    // Fetch real balance after connect
                    useStore.getState().fetchBalances(publicKey);
                }
            });
        } catch (error) {
            console.error(error);
            set({ isConnecting: false });
        }
    },

    fetchBalances: async (publicKey: string) => {
        try {
            const res = await fetch(`https://horizon-testnet.stellar.org/accounts/${publicKey}`);
            if (res.ok) {
                const data = await res.json();
                const nativeBalance = data.balances?.find((b: { asset_type: string; balance: string }) => b.asset_type === 'native');
                if (nativeBalance) {
                    set({ xlmBalance: nativeBalance.balance });
                }
            }
        } catch (error) {
            console.error("Failed to fetch balance:", error);
        }
    },

    disconnect: () => {
        set({ address: null, xlmBalance: "0", userStaked: "0", pendingRewards: "0" });
    },

    setTxStatus: (status, hash) => {
        set({ txStatus: status, txHash: hash || null });
    },

    updateBalances: (xlmBalance, totalStaked, userStaked, pendingRewards) => {
        set({ xlmBalance, totalStaked, userStaked, pendingRewards });
    }
}));
