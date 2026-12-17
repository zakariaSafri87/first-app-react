import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({ setIsAuthenticated, setUser }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    function handleSubmit(event) {
        event.preventDefault()

        if (email === 'zakaria.s@test.ma' && password === '123456') {
            setIsAuthenticated(true)
            setUser({ email })
            navigate('/hooks', { replace: true })
        } else {
            setError('Email ou mot de passe incorrect.')
        }
    }

    return (
        <div>
            <h1>Connexion</h1>
            <form onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="email">Email : </label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </p>
                <p>
                    <label htmlFor="password">Mot de passe : </label>
                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </p>
                {error && <p role="alert">{error}</p>}
                <button type="submit">Se connecter</button>
            </form>
        </div>
    );
}

export default Login;