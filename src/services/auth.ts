
import { generateFakeWalletAddress } from '@/lib/utils';
import { mockUser, SimulatedUser } from '@/lib/mock-db';

// This is a placeholder service to simulate auth logic.
// In a real application, this would interact with Firebase Auth.

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const authService = {
  signUp: async (email: string, password: string, displayName: string): Promise<SimulatedUser> => {
    await delay(1000); // Simulate network request
    if (email.includes('fail')) {
        throw new Error("This email address is already in use.");
    }
    
    // In a real app, you'd get the user object from Firebase Auth
    // Here we just create a new mock user
    const newUser: SimulatedUser = {
      uid: `sim_${Date.now()}`,
      email: email,
      displayName: displayName,
      walletAddress: generateFakeWalletAddress(),
      rfndBalance: 1000, // Starting bonus balance
      photoURL: `https://i.pravatar.cc/150?u=${email}`
    };

    return newUser;
  },

  signIn: async (email: string, password: string): Promise<SimulatedUser> => {
    await delay(1000); // Simulate network request
    if (email !== mockUser.email || password !== 'password123') {
      throw new Error("Invalid credentials. Please try again.");
    }
    return mockUser;
  },

  signOut: async (): Promise<void> => {
    await delay(500); // Simulate network request
    console.log("User signed out.");
    return;
  },
  
  // The social logins would be more complex to simulate without a backend,
  // so we'll just have them return the mock user for demo purposes.
  signInWithGoogle: async (): Promise<SimulatedUser> => {
     await delay(1000);
     return mockUser;
  },
  
  signInWithApple: async (): Promise<SimulatedUser> => {
    await delay(1000);
    return mockUser;
  },

  updateUserProfile: async (profile: Partial<SimulatedUser>): Promise<void> => {
    await delay(500);
    // In a real app, this would update Firestore and Firebase Auth profile
    console.log("Profile updated with:", profile);
    return;
  },

  changePassword: async (currentPassword: string, newPassword: string): Promise<void> => {
    await delay(1000);
    if (currentPassword !== 'password123') {
      throw new Error("Current password does not match.");
    }
    console.log("Password changed successfully.");
    return;
  },
};
