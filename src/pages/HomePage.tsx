import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'
import ChannelList from '../components/ChannelList'
import Chat from '../components/Chat'
import { Group, Paper } from '@mantine/core'
import MessageForm from '../components/MessageForm'

const HomePage = () => {
    const token = useAuthStore((state) => state.token)

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return (
        <Group align="flex-start" gap="md" p="md" wrap="nowrap">
            <Paper p="md" withBorder w={220}>
                <ChannelList />
            </Paper>

            <Paper p="md" withBorder style={{ flex: 1 }}>
                <Chat />
                <MessageForm />
            </Paper>
        </Group>
    )
}

export default HomePage
