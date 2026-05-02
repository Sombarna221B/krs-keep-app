import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MdPerson, MdEmail, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { validateEmail } from '../../utils/helper'
import api from '../../utils/api'
import './Auth.css'

const SignUp = () => {
    const [name, setName]             = useState('')
    const [email, setEmail]           = useState('')
    const [password, setPassword]     = useState('')
    const [confirmPass, setConfirmPass] = useState('')
    const [showPass, setShowPass]     = useState(false)
    const [showCPass, setShowCPass]   = useState(false)
    const [error, setError]           = useState('')
    const [loading, setLoading]       = useState(false)
    const { login }                   = useAuth()
    const { isDark, toggleTheme }     = useTheme()
    const navigate                    = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!name.trim()) { setError('Name is required'); return }
        if (!validateEmail(email)) { setError('Enter a valid email address'); return }
        if (password.length < 6) { setError('Password must be at least 6 characters'); return }
        if (password !== confirmPass) { setError('Passwords do not match'); return }
        setError(''); setLoading(true)
        try {
            const res = await api.post('/users/register', { name, email, pass: password, cPass: confirmPass })
            login(res.data.user, res.data.token)
            navigate('/')
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed. Please try again.')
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
                <h2 className="auth-title">Create account</h2>
                <p className="auth-subtitle">Start capturing your ideas</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-wrap">
                        <MdPerson className="input-icon" />
                        <input
                            type="text"
                            className="auth-input"
                            placeholder="Full name"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            autoComplete="name"
                        />
                    </div>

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
                            placeholder="Password (min 6 chars)"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                        <button type="button" className="pass-toggle" onClick={() => setShowPass(p => !p)}>
                            {showPass ? <MdVisibilityOff /> : <MdVisibility />}
                        </button>
                    </div>

                    <div className="input-wrap">
                        <MdLock className="input-icon" />
                        <input
                            type={showCPass ? 'text' : 'password'}
                            className="auth-input"
                            placeholder="Confirm password"
                            value={confirmPass}
                            onChange={e => setConfirmPass(e.target.value)}
                        />
                        <button type="button" className="pass-toggle" onClick={() => setShowCPass(p => !p)}>
                            {showCPass ? <MdVisibilityOff /> : <MdVisibility />}
                        </button>
                    </div>

                    {error && <p className="auth-error">⚠ {error}</p>}

                    <button type="submit" className="auth-submit" disabled={loading}>
                        {loading ? <span className="btn-spinner" /> : 'Create Account'}
                    </button>
                </form>

                <p className="auth-switch">
                    Already have an account? <Link to="/signin">Sign in</Link>
                </p>
            </div>
        </div>
    )
}

export default SignUp
