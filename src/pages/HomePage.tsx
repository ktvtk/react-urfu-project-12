import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'
import ChannelList from '../components/channelList'
import Chat from '../components/chat'
import { Group, Paper } from '@mantine/core'
import MessageForm from '../components/messageForm'
import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { socket } from '../socket'
import ConnectionStatus from '../components/connectionStatus'

const HomePage = () => {
    const token = useAuthStore((state) => state.token)

    if (!token) {
        return <Navigate to="/login" replace />
    }

    const queryClient = useQueryClient()

    useEffect(() => {
        const handleNewMessage = () => {
            queryClient.invalidateQueries({
                queryKey: ['messages', token],
            })
        }

        socket.on('newMessage', handleNewMessage)

        return () => {
            socket.off('newMessage', handleNewMessage)
        }
    }, [queryClient, token])

    return (
        <Group align="flex-start" gap="md" p="md" wrap="nowrap">
            <Paper p="md" withBorder w={220}>
                <ChannelList />
            </Paper>

            <Paper p="md" withBorder style={{ flex: 1 }}>
                <ConnectionStatus />
                <Chat />
                <MessageForm />
            </Paper>
        </Group>
    )
}

export default HomePage
