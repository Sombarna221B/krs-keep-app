import { useState, useEffect, useCallback } from 'react'
import { MdAdd, MdStickyNote2 } from 'react-icons/md'
import Navbar from '../../components/Navbar/Navbar'
import NoteCard from '../../components/Cards/NoteCard'
import AddEditNoteModal from '../../components/modals/AddEditNoteModal'
import Toast from '../../components/Toast'
import api from '../../utils/api'
import './Home.css'

const Home = () => {
    const [notes, setNotes]             = useState([])
    const [loading, setLoading]         = useState(true)
    const [modal, setModal]             = useState({ open: false, note: null })
    const [search, setSearch]           = useState('')
    const [toast, setToast]             = useState(null)
    const [showArchive, setShowArchive] = useState(false)
    const [activeTag, setActiveTag]     = useState('')
    const [allTags, setAllTags]         = useState([])

    const showToast = (message, type = 'info') => setToast({ message, type })

    const fetchNotes = useCallback(async () => {
        setLoading(true)
        try {
            const params = new URLSearchParams()
            if (search) params.set('search', search)
            if (activeTag) params.set('tag', activeTag)
            if (showArchive) params.set('archived', 'true')
            const res = await api.get(`/notes?${params}`)
            setNotes(res.data.notes || [])
        } catch (e) {
            showToast('Failed to load notes', 'error')
        } finally {
            setLoading(false)
        }
    }, [search, activeTag, showArchive])

    const fetchTags = useCallback(async () => {
        try {
            const res = await api.get('/notes/tags/all')
            setAllTags(res.data.tags || [])
        } catch {}
    }, [])

    useEffect(() => { fetchNotes() }, [fetchNotes])
    useEffect(() => { fetchTags() }, [fetchTags])

    const handleSaveNote = async (noteData) => {
        try {
            if (noteData.id) {
                await api.patch(`/notes/${noteData.id}`, noteData)
                showToast('Note updated ✓', 'success')
            } else {
                await api.post('/notes', noteData)
                showToast('Note created ✓', 'success')
            }
            fetchNotes()
            fetchTags()
        } catch {
            showToast('Failed to save note', 'error')
        }
        setModal({ open: false, note: null })
    }

    const handleDelete = async (noteId) => {
        if (!window.confirm('Delete this note?')) return
        try {
            await api.delete(`/notes/${noteId}`)
            setNotes(prev => prev.filter(n => n._id !== noteId))
            showToast('Note deleted', 'info')
        } catch {
            showToast('Failed to delete note', 'error')
        }
    }

    const handlePin = async (note) => {
        try {
            await api.patch(`/notes/${note._id}/pin`)
            setNotes(prev => {
                const updated = prev.map(n => n._id === note._id ? { ...n, isPinned: !n.isPinned } : n)
                return updated.sort((a, b) => b.isPinned - a.isPinned || new Date(b.createdAt) - new Date(a.createdAt))
            })
        } catch { showToast('Failed to update pin', 'error') }
    }

    const handleArchive = async (note) => {
        try {
            await api.patch(`/notes/${note._id}/archive`)
            setNotes(prev => prev.filter(n => n._id !== note._id))
            showToast(note.isArchived ? 'Note unarchived' : 'Note archived', 'info')
        } catch { showToast('Failed to archive note', 'error') }
    }

    const pinnedNotes = notes.filter(n => n.isPinned)
    const otherNotes  = notes.filter(n => !n.isPinned)

    return (
        <div className="home">
            <Navbar
                onSearch={setSearch}
                searchQuery={search}
                onToggleArchive={() => { setShowArchive(p => !p); setSearch(''); setActiveTag('') }}
                showArchive={showArchive}
            />

            <main className="home-main">
                {/* Tag filter bar */}
                {allTags.length > 0 && !showArchive && (
                    <div className="tag-filter-bar">
                        <button
                            className={`tag-filter-btn ${activeTag === '' ? 'active' : ''}`}
                            onClick={() => setActiveTag('')}
                        >All</button>
                        {allTags.map(tag => (
                            <button
                                key={tag}
                                className={`tag-filter-btn ${activeTag === tag ? 'active' : ''}`}
                                onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
                            >#{tag}</button>
                        ))}
                    </div>
                )}

                {loading ? (
                    <div className="home-loading">
                        <div className="spinner" />
                        <p>Loading notes…</p>
                    </div>
                ) : notes.length === 0 ? (
                    <div className="home-empty">
                        <MdStickyNote2 className="empty-icon" />
                        <h3>{showArchive ? 'No archived notes' : search || activeTag ? 'No notes match your search' : 'No notes yet'}</h3>
                        <p>{!showArchive && !search && !activeTag && 'Click the + button to create your first note!'}</p>
                    </div>
                ) : (
                    <div className="notes-wrapper">
                        {pinnedNotes.length > 0 && (
                            <section>
                                <h2 className="section-label">📌 Pinned</h2>
                                <div className="notes-grid">
                                    {pinnedNotes.map(note => (
                                        <NoteCard
                                            key={note._id}
                                            note={note}
                                            onEdit={() => setModal({ open: true, note })}
                                            onDelete={() => handleDelete(note._id)}
                                            onPin={() => handlePin(note)}
                                            onArchive={() => handleArchive(note)}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}

                        {otherNotes.length > 0 && (
                            <section>
                                {pinnedNotes.length > 0 && <h2 className="section-label">📄 Others</h2>}
                                <div className="notes-grid">
                                    {otherNotes.map(note => (
                                        <NoteCard
                                            key={note._id}
                                            note={note}
                                            onEdit={() => setModal({ open: true, note })}
                                            onDelete={() => handleDelete(note._id)}
                                            onPin={() => handlePin(note)}
                                            onArchive={() => handleArchive(note)}
                                        />
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </main>

            {!showArchive && (
                <button className="fab" onClick={() => setModal({ open: true, note: null })} title="Add note">
                    <MdAdd />
                </button>
            )}

            {modal.open && (
                <AddEditNoteModal
                    note={modal.note}
                    onClose={() => setModal({ open: false, note: null })}
                    onSave={handleSaveNote}
                />
            )}

            {toast && (
                <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
            )}
        </div>
    )
}

export default Home
