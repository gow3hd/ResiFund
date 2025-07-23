
import { generateFakeWalletAddress, generateFakeTxHash } from "./utils";

// This file simulates a simple in-memory database.

export interface SimulatedUser {
    uid: string;
    email: string;
    displayName: string | null;
    photoURL: string | null;
    walletAddress: string;
    rfndBalance: number;
}

export interface Investment {
    id: string;
    userId: string;
    projectId: string;
    amountInvested: number;
    tokensReceived: number;
    investmentDate: string;
}

export interface Transaction {
    id: string;
    userId: string;
    projectId: string | null;
    hash: string;
    action: string;
    amount: number;
    currency: string;
    date: string;
}

// Initial state for our mock user and their data
export const mockUser: SimulatedUser = {
    uid: 'mock_user_123',
    email: 'investor@resifund.com',
    displayName: 'Alex Green',
    photoURL: 'https://i.pravatar.cc/150?u=investor@resifund.com',
    walletAddress: generateFakeWalletAddress(),
    rfndBalance: 1000,
};

const initialInvestments: Investment[] = [
    {
        id: 'inv_1',
        userId: 'mock_user_123',
        projectId: 'p003',
        amountInvested: 250,
        tokensReceived: 250 / (120000 / 1000000), // price is fictional
        investmentDate: new Date('2024-04-15T10:00:00Z').toISOString(),
    }
];

const initialTransactions: Transaction[] = [
     {
        id: 'txn_1',
        userId: 'mock_user_123',
        projectId: 'p003',
        hash: generateFakeTxHash(),
        action: 'Invest in Smart Water Management System',
        amount: 250,
        currency: 'USD',
        date: new Date('2024-04-15T10:00:00Z').toISOString(),
    },
    {
        id: 'txn_0',
        userId: 'mock_user_123',
        projectId: null,
        hash: generateFakeTxHash(),
        action: 'Wallet Creation Bonus',
        amount: 1000,
        currency: 'RFND',
        date: new Date('2024-04-14T09:00:00Z').toISOString(),
    }
];

// Our "database" store
interface DbStore {
    investments: Investment[];
    transactions: Transaction[];
}

export const db: DbStore = {
    investments: [...initialInvestments],
    transactions: [...initialTransactions],
};

// --- "DB" Helper Functions ---

export const addInvestment = (investment: Investment) => {
    db.investments.push(investment);
}

export const addTransaction = (transaction: Transaction) => {
    db.transactions.push(transaction);
}

export const getPortfolioForUser = (userId: string) => {
    return {
        investments: db.investments.filter(inv => inv.userId === userId),
        transactions: db.transactions.filter(tx => tx.userId === userId).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    }
}
