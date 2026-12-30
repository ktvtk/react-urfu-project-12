
import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '../store/auth'

export type Channel = {
    id: string
    name: string
    removable: boolean
}

const fetchChannels = async (token: string): Promise<Channel[]> => {
    const response = await fetch('/api/v1/channels', {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })

    if (!response.ok) {
        throw new Error('Не удалось загрузить каналы')
    }

    return response.json()
}

export const useChannels = () => {
    const token = useAuthStore((state) => state.token)

    return useQuery({
        queryKey: ['channels', token],
        queryFn: () => {
            if (!token) {
                throw new Error('Пользователь не авторизован')
            }

            return fetchChannels(token)
        },
        enabled: Boolean(token),
    })
}
