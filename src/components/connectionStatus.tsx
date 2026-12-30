import { useEffect, useState } from 'react'
import { Text } from '@mantine/core'
import { socket } from '../socket'

const ConnectionStatus = () => {
    const [isConnected, setIsConnected] = useState(socket.connected)

    useEffect(() => {
        const handleConnect = () => setIsConnected(true)
        const handleDisconnect = () => setIsConnected(false)

        socket.on('connect', handleConnect)
        socket.on('disconnect', handleDisconnect)

        return () => {
            socket.off('connect', handleConnect)
            socket.off('disconnect', handleDisconnect)
        }
    }, [])

    return (
        <Text size="sm" c={isConnected ? 'green' : 'red'}>
            {isConnected ? 'Подключено' : 'Нет соединения'}
        </Text>
    )
}

export default ConnectionStatus