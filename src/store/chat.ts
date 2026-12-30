import { create } from 'zustand'

type ChatState = {
    currentChannelId: string | null
    modal: string | null
    setCurrentChannelId: (id: string) => void
    setModal: (modal: string | null) => void
}

export const useChatStore = create<ChatState>()((set) => ({
    currentChannelId: null,
    modal: null,

    setCurrentChannelId: (id) => set({ currentChannelId: id }),
    setModal: (modal) => set({ modal }),
}))