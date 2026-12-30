import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
    token: string | null
    username: string | null
    setAuth: (token: string, username: string) => void
}

export const useAuthStore = create<AuthState>()(
    persist<AuthState>(
        (set) => ({
            token: null,
            username: null,

            setAuth: (token, username) => set({ token, username }),
        }),
        {
            name: 'auth',
        },
    ),
)