
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Button, Group, TextInput } from '@mantine/core'
import { useAuthStore } from '../store/auth'
import { useChatStore } from '../store/chat'

const MessageForm = () => {
    const [message, setMessage] = useState('')

    const token = useAuthStore((state) => state.token)
    const username = useAuthStore((state) => state.username)
    const currentChannelId = useChatStore((state) => state.currentChannelId)

    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: async (body: string) => {
            const response = await fetch('/api/v1/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    body,
                    channelId: currentChannelId,
                    username,
                }),
            })

            if (!response.ok) {
                throw new Error('Не удалось отправить сообщение')
            }

            return response.json()
        },

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['messages', token] })
            setMessage('')
        },
    })

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const trimmedMessage = message.trim()

        if (!trimmedMessage || !currentChannelId) {
            return
        }

        mutation.mutate(trimmedMessage)
    }

    return (
        <form onSubmit={handleSubmit}>
            <Group gap="xs">
                <TextInput
                    placeholder="Введите сообщение..."
                    value={message}
                    onChange={(event) => setMessage(event.currentTarget.value)}
                    style={{ flex: 1 }}
                    disabled={mutation.isPending}
                />

                <Button
                    type="submit"
                    disabled={!message.trim() || !currentChannelId || mutation.isPending}
                >
                    Отправить
                </Button>
            </Group>

            {mutation.isError && (
                <p>Не удалось отправить сообщение. Попробуйте ещё раз.</p>
            )}
        </form>
    )
}

export default MessageForm
