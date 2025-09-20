import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '@/lib/types';
import { users } from '@/lib/data';

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string) => void;
  logout: () => void;
}

// Mock "dios" user. For a real app, this would come from an API.
const diosUser: User = {
    id: 'user-dios',
    name: 'Dios',
    avatarUrl: 'https://placehold.co/40x40.png',
    email: 'admin@segurarse.com',
    role: 'Admin',
    permissions: ['crear-ticket', 'editar-ticket', 'cambiar-estado', 'importar-azure', 'crear-azure'],
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      login: (email) => {
        // In a real app, you'd verify password and fetch user from an API
        if (email.toLowerCase() === 'admin@segurarse.com') {
          set({ user: diosUser, isLoggedIn: true });
        } else {
            // Find user in mock data
            const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (foundUser) {
                set({ user: foundUser, isLoggedIn: true });
            } else {
                console.error("Login failed: User not found");
            }
        }
      },
      logout: () => {
        set({ user: null, isLoggedIn: false });
      },
    }),
    {
      name: 'auth-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
