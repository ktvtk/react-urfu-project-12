import { useForm } from '@mantine/form'
import { TextInput, PasswordInput, Button } from '@mantine/core'

const LoginPage = () => {
    const form = useForm({
        initialValues: {
            username: '',
            password: '',
        },
    })

    const handleSubmit = (values: typeof form.values) => {
        console.log(values)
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

            <Button type="submit">
                Войти
            </Button>
        </form>
    )
}

export default LoginPage