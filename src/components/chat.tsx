
import { useMessages } from '../hooks/useMessages'
import { useChatStore } from '../store/chat'
import { Stack, Text, Paper } from '@mantine/core'

const Chat = () => {

    const { data: messages, isPending, error } = useMessages()
    const currentChannelId = useChatStore((state) => state.currentChannelId)

    if (!currentChannelId) {
        return <Text c="dimmed">Выберите канал</Text>
    }

    if (isPending) {
        return <Text>Загрузка сообщений...</Text>
    }

    if (error) {
        return <Text c="red">Не удалось загрузить сообщения</Text>
    }

    const channelMessages = messages?.filter(
        (message) => message.channelId === currentChannelId,
    )

    return (
        <Stack gap="sm">
            {channelMessages?.map((message) => (
                <Paper key={message.id} p="sm" withBorder>
                    <Text fw={700}>{message.username}</Text>
                    <Text>{message.body}</Text>
                </Paper>
            ))}

            {channelMessages?.length === 0 && (
                <Text c="dimmed">Пока нет сообщений</Text>
            )}
        </Stack>
    )
}

export default Chat
