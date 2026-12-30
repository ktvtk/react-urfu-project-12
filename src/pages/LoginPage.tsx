
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from '@mantine/form'
import { TextInput, PasswordInput, Button, Alert } from '@mantine/core'
import { useAuthStore } from '../store/auth'

const LoginPage = () => {
    const navigate = useNavigate()
    const setAuth = useAuthStore((state) => state.setAuth)

    const [error, setError] = useState('')

    const form = useForm({
        initialValues: {
            username: '',
            password: '',
        },
    })

    const handleSubmit = async (values: typeof form.values) => {
        setError('')

        try {
            const response = await fetch('/api/v1/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            })

            if (!response.ok) {
                setError('Неверное имя пользователя или пароль')
                return
            }

            const data: { token: string; username: string } = await response.json()

            setAuth(data.token, data.username)
            navigate('/')
        }
        catch {
            setError('Не удалось подключиться к серверу. Попробуйте ещё раз.')
        }
    }

    return (
        <form onSubmit={form.onSubmit(handleSubmit)}>
            <TextInput
                label="Имя пользователя"
                placeholder="Введите имя пользователя"
                {...form.getInputProps('username')}
            />

            <PasswordInput
                label="Пароль"
                placeholder="Введите пароль"
                {...form.getInputProps('password')}
            />

            {error && (
                <Alert color="red" mt="md">
                    {error}
                </Alert>
            )}

            <Button type="submit" mt="md">
                Войти
            </Button>
        </form>
    )
}

export default LoginPage
