
import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '../store/auth'

export type Message = {
    id: string
    body: string
    channelId: string
    username: string
}

const fetchMessages = async (token: string): Promise<Message[]> => {
    const response = await fetch('/api/v1/messages', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('Не удалось загрузить сообщения')
    }

    return response.json()
}

export const useMessages = () => {
    const token = useAuthStore((state) => state.token)

    return useQuery({
        queryKey: ['messages', token],
        queryFn: () => {
            if (!token) {
                throw new Error('Пользователь не авторизован')
            }

            return fetchMessages(token)
        },
        enabled: Boolean(token),
    })
}
