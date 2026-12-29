import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
    token: string | null
    setToken: (token: string) => void
}

export const useAuthStore = create<AuthState>()(
    persist<AuthState>(
        (set) => ({
            token: null,
            setToken: (token) => set({ token }),
        }),
        {
            name: 'auth',
        },
    ),
)