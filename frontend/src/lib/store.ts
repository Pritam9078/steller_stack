import { create } from 'zustand';
import { StellarWalletsKit, WalletNetwork, allowAllModules } from '@creit.tech/stellar-wallets-kit';

interface AppState {
    address: string | null;
    sstBalance: string;
    totalStaked: string;
    userStaked: string;
    pendingRewards: string;
    isConnecting: boolean;
    txStatus: 'idle' | 'submitting' | 'pending' | 'success' | 'failed';
    txHash: string | null;

    connect: () => Promise<void>;
    disconnect: () => void;
    setTxStatus: (status: AppState['txStatus'], hash?: string | null) => void;
    updateBalances: (sst: string, total: string, userStaked: string, pending: string) => void;
}

export const kit = new StellarWalletsKit({
    network: WalletNetwork.TESTNET,
    modules: allowAllModules(),
});

export const useStore = create<AppState>((set) => ({
    address: null,
    sstBalance: "0",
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
                    // @ts-ignore
                    const publicKey = await kit.getPublicKey();
                    set({ address: publicKey, isConnecting: false });
                }
            });
        } catch (error) {
            console.error(error);
            set({ isConnecting: false });
        }
    },

    disconnect: () => {
        set({ address: null, sstBalance: "0", userStaked: "0", pendingRewards: "0" });
    },

    setTxStatus: (status, hash) => {
        set({ txStatus: status, txHash: hash || null });
    },

    updateBalances: (sstBalance, totalStaked, userStaked, pendingRewards) => {
        set({ sstBalance, totalStaked, userStaked, pendingRewards });
    }
}));
