import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { validateEmail } from '../../utils/helper'
import api from '../../utils/api'
import './Auth.css'

const SignIn = () => {
    const [email, setEmail]           = useState('')
    const [password, setPassword]     = useState('')
    const [showPass, setShowPass]     = useState(false)
    const [error, setError]           = useState('')
    const [loading, setLoading]       = useState(false)
    const { login }                   = useAuth()
    const { isDark, toggleTheme }     = useTheme()
    const navigate                    = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validateEmail(email)) { setError('Enter a valid email address'); return }
        if (!password) { setError('Password is required'); return }
        setError(''); setLoading(true)
        try {
            const res = await api.post('/users/login', { email, pass: password })
            login(res.data.user, res.data.token)
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid email or password')
        } finally { setLoading(false) }
    }

    return (
        <div className="auth-page">
            <button className="auth-theme-toggle" onClick={toggleTheme} title="Toggle theme">
                {isDark ? '☀️' : '🌙'}
            </button>

            <div className="auth-card">
                <div className="auth-logo">📝</div>
                <h1 className="auth-brand">KRS Keep</h1>
                <h2 className="auth-title">Welcome back</h2>
                <p className="auth-subtitle">Sign in to your notes</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-wrap">
                        <MdEmail className="input-icon" />
                        <input
                            type="email"
                            className="auth-input"
                            placeholder="Email address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            autoComplete="email"
                        />
                    </div>

                    <div className="input-wrap">
                        <MdLock className="input-icon" />
                        <input
                            type={showPass ? 'text' : 'password'}
                            className="auth-input"
                            placeholder="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                        <button type="button" className="pass-toggle" onClick={() => setShowPass(p => !p)}>
                            {showPass ? <MdVisibilityOff /> : <MdVisibility />}
                        </button>
                    </div>

                    {error && <p className="auth-error">⚠ {error}</p>}

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? <span className="btn-spinner" /> : 'Sign In'}
                    </button>
                </form>

                <p className="auth-switch">
                    Don't have an account? <Link to="/signup">Create one</Link>
                </p>
            </div>
        </div>
    )
}

export default SignIn
