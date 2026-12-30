import { useChannels } from '../hooks/useChannels'
import { useChatStore } from '../store/chat'
import { Button, Stack, Text } from '@mantine/core'
import { useEffect } from 'react'

const ChannelList = () => {
    const { data: channels, isPending, error } = useChannels()

    const currentChannelId = useChatStore((state) => state.currentChannelId)
    const setCurrentChannelId = useChatStore((state) => state.setCurrentChannelId)

    useEffect(() => {
        if (!channels || currentChannelId) {
            return
        }

        const generalChannel = channels.find(
            (channel) => channel.name === 'general' || channel.name === 'General',
        )

        if (generalChannel) {
            setCurrentChannelId(generalChannel.id)
        }
    }, [channels, currentChannelId, setCurrentChannelId])

    if (isPending) {
        return <Text>Загрузка каналов...</Text>
    }

    if (error) {
        return <Text c="red">Не удалось загрузить каналы</Text>
    }

    return (
        <Stack gap="xs">
        <Text fw={700}>Каналы</Text>

    {channels?.map((channel) => (
        <Button
            key={channel.id}
        variant={currentChannelId === channel.id ? 'filled' : 'subtle'}
        color="dark"
        justify="flex-start"
        onClick={() => setCurrentChannelId(channel.id)}
    >
    # {channel.name}
        </Button>
    ))}
    </Stack>
)
}

export default ChannelList
