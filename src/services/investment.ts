
// This is a placeholder service to simulate backend (e.g., Cloud Functions) logic.
// For the demo, it interacts with a local, in-memory "database".

import { projects } from '@/lib/projects-data';
import { generateFakeTxHash } from '@/lib/utils';
import { db, addInvestment, addTransaction, getPortfolioForUser, SimulatedUser } from '@/lib/mock-db';

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const investmentService = {
  makeInvestment: async (
    user: SimulatedUser,
    projectId: string,
    amount: number,
    tokensReceived: number,
    updateUser: (user: SimulatedUser) => void
  ): Promise<boolean> => {
    
    console.log(`Simulating investment for user ${user.uid} in project ${projectId} for $${amount}`);
    await delay(1500); // Simulate network delay

    const project = projects.find(p => p.id === projectId);
    if (!project) {
        throw new Error("Project not found.");
    }
    if (project.status !== 'Funding') {
        throw new Error("This project is not currently accepting investments.");
    }

    // Simulate updating project data
    project.fundingCurrent += amount;
    project.investors += 1;
    if (project.fundingCurrent >= project.fundingGoal) {
        project.status = 'Live'; // Or 'Funded'
    }

    // Create investment record
    const newInvestment = {
        id: `inv_${Date.now()}`,
        userId: user.uid,
        projectId,
        amountInvested: amount,
        tokensReceived: tokensReceived,
        investmentDate: new Date().toISOString(),
    };
    addInvestment(newInvestment);

    // Create transaction record
    const newTransaction = {
        id: `txn_${Date.now()}`,
        userId: user.uid,
        projectId,
        hash: generateFakeTxHash(),
        action: `Invest in ${project.name}`,
        amount,
        currency: 'USD',
        date: new Date().toISOString(),
    };
    addTransaction(newTransaction);
    
    // Update user's RFND balance
    const updatedUser = { ...user, rfndBalance: (user.rfndBalance || 0) - tokensReceived };
    updateUser(updatedUser);

    console.log("Transaction successfully committed to mock DB!");
    return true;
  },

  getPortfolio: async (userId: string) => {
    await delay(500);
    const { investments, transactions } = getPortfolioForUser(userId);
    return { investments, transactions };
  },
};
