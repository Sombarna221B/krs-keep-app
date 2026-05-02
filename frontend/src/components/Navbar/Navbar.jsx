import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MdSearch, MdClose, MdDarkMode, MdLightMode, MdLogout, MdArchive } from 'react-icons/md'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { getInitials } from '../../utils/helper'
import './Navbar.css'

const Navbar = ({ onSearch, searchQuery, onToggleArchive, showArchive }) => {
    const { user, logout } = useAuth()
    const { isDark, toggleTheme } = useTheme()
    const [localSearch, setLocalSearch] = useState(searchQuery || '')

    const handleSearch = (e) => {
        const v = e.target.value
        setLocalSearch(v)
        onSearch?.(v)
    }

    const clearSearch = () => {
        setLocalSearch('')
        onSearch?.('')
    }

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                <Link to="/" className="navbar-brand">
                    <span className="navbar-logo">📝</span>
                    <span className="navbar-title">KRS Keep</span>
                </Link>

                {user && (
                    <div className="navbar-search">
                        <MdSearch className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search notes…"
                            value={localSearch}
                            onChange={handleSearch}
                            className="search-input"
                        />
                        {localSearch && (
                            <button className="search-clear" onClick={clearSearch}>
                                <MdClose />
                            </button>
                        )}
                    </div>
                )}

                <div className="navbar-actions">
                    {user && (
                        <button
                            className={`nav-icon-btn ${showArchive ? 'active' : ''}`}
                            onClick={onToggleArchive}
                            title={showArchive ? 'Show notes' : 'Show archived'}
                        >
                            <MdArchive />
                        </button>
                    )}
                    <button className="nav-icon-btn" onClick={toggleTheme} title="Toggle theme">
                        {isDark ? <MdLightMode /> : <MdDarkMode />}
                    </button>

                    {user && (
                        <div className="navbar-profile">
                            <div className="avatar">{getInitials(user.name)}</div>
                            <div className="profile-dropdown">
                                <p className="profile-name">{user.name}</p>
                                <p className="profile-email">{user.email}</p>
                                <hr className="dropdown-divider" />
                                <button className="dropdown-logout" onClick={logout}>
                                    <MdLogout /> Logout
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    )
}

export default Navbar
