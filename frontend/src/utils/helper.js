export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
}

export const getInitials = (name) => {
    if (!name) return '?'
    const words = name.trim().split(' ')
    return words.slice(0, 2).map(w => w[0]).join('').toUpperCase()
}

export const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    })
}

export const NOTE_COLORS = {
    default: { label: 'Default', bg: 'var(--note-default)', border: 'var(--note-default-border)' },
    red:     { label: 'Red',     bg: 'var(--note-red)',     border: 'var(--note-red-border)' },
    orange:  { label: 'Orange',  bg: 'var(--note-orange)',  border: 'var(--note-orange-border)' },
    yellow:  { label: 'Yellow',  bg: 'var(--note-yellow)',  border: 'var(--note-yellow-border)' },
    green:   { label: 'Green',   bg: 'var(--note-green)',   border: 'var(--note-green-border)' },
    teal:    { label: 'Teal',    bg: 'var(--note-teal)',    border: 'var(--note-teal-border)' },
    blue:    { label: 'Blue',    bg: 'var(--note-blue)',    border: 'var(--note-blue-border)' },
    purple:  { label: 'Purple',  bg: 'var(--note-purple)',  border: 'var(--note-purple-border)' },
    pink:    { label: 'Pink',    bg: 'var(--note-pink)',    border: 'var(--note-pink-border)' },
}
