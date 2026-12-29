import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

const HomePage = () => {
    const token = useAuthStore((state) => state.token)

    if (!token) {
        return <Navigate to="/login" replace />
    }

    return (
        <div>
            <h1>Главная страница</h1>
        </div>
    )
}

export default HomePage