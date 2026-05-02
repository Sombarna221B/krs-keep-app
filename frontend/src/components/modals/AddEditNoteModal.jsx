import { useState, useEffect, useRef } from 'react'
import { MdClose, MdAdd } from 'react-icons/md'
import { NOTE_COLORS } from '../../utils/helper'
import './Modal.css'

const AddEditNoteModal = ({ note, onClose, onSave }) => {
    const [title, setTitle]     = useState('')
    const [content, setContent] = useState('')
    const [tags, setTags]       = useState([])
    const [color, setColor]     = useState('default')
    const [tagInput, setTagInput] = useState('')
    const [error, setError]     = useState('')
    const titleRef = useRef()

    useEffect(() => {
        if (note) {
            setTitle(note.title || '')
            setContent(note.content || '')
            setTags(note.tags || [])
            setColor(note.color || 'default')
        }
        titleRef.current?.focus()
    }, [note])

    const addTag = () => {
        const t = tagInput.trim().toLowerCase().replace(/\s+/g, '-')
        if (t && !tags.includes(t)) setTags([...tags, t])
        setTagInput('')
    }

    const removeTag = (tag) => setTags(tags.filter(t => t !== tag))

    const handleTagKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag() }
    }

    const handleSave = () => {
        if (!title.trim()) { setError('Title is required'); return }
        if (!content.trim()) { setError('Content is required'); return }
        setError('')
        onSave({ id: note?._id, title: title.trim(), content: content.trim(), tags, color })
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose()
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleSave()
    }

    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal" onKeyDown={handleKeyDown}>
                <div className="modal-header">
                    <h2 className="modal-title">{note ? 'Edit Note' : 'New Note'}</h2>
                    <button className="modal-close" onClick={onClose}><MdClose /></button>
                </div>

                <div className="modal-body">
                    <div className="form-group">
                        <label className="form-label">Title</label>
                        <input
                            ref={titleRef}
                            type="text"
                            className="form-input"
                            placeholder="Note title…"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            maxLength={200}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Content</label>
                        <textarea
                            className="form-textarea"
                            placeholder="Write your note here…"
                            value={content}
                            onChange={e => setContent(e.target.value)}
                            rows={8}
                            maxLength={10000}
                        />
                        <span className="char-count">{content.length}/10000</span>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Color</label>
                        <div className="color-picker">
                            {Object.entries(NOTE_COLORS).map(([key, val]) => (
                                <button
                                    key={key}
                                    className={`color-dot ${color === key ? 'selected' : ''}`}
                                    style={{ background: val.bg === 'var(--note-default)' ? 'var(--surface-elevated)' : val.bg, border: `2px solid ${color === key ? 'var(--primary)' : val.border}` }}
                                    onClick={() => setColor(key)}
                                    title={val.label}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Tags</label>
                        <div className="tags-input-wrap">
                            {tags.map(tag => (
                                <span key={tag} className="tag-pill">
                                    #{tag}
                                    <button className="tag-remove" onClick={() => removeTag(tag)}>×</button>
                                </span>
                            ))}
                            <input
                                type="text"
                                className="tags-input"
                                placeholder="Add tag…"
                                value={tagInput}
                                onChange={e => setTagInput(e.target.value)}
                                onKeyDown={handleTagKeyDown}
                            />
                            <button className="tag-add-btn" onClick={addTag}>
                                <MdAdd />
                            </button>
                        </div>
                    </div>

                    {error && <p className="error-text">⚠ {error}</p>}
                </div>

                <div className="modal-footer">
                    <span className="modal-hint">Ctrl+Enter to save · Esc to close</span>
                    <div className="modal-actions">
                        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleSave}>
                            {note ? 'Update' : 'Add Note'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddEditNoteModal
