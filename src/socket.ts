import { io } from 'socket.io-client'

export const socket = io()

socket.on('connect', () => {
    console.log('Socket подключён:', socket.id)
})

socket.on('connect_error', (error) => {
    console.error('Ошибка подключения Socket:', error.message)
})

socket.on('disconnect', (reason) => {
    console.log('Socket отключён:', reason)
})