import { MdOutlinePushPin, MdPushPin, MdCreate, MdDelete, MdArchive, MdUnarchive } from 'react-icons/md'
import { formatDate, NOTE_COLORS } from '../../utils/helper'
import './NoteCard.css'

const NoteCard = ({ note, onEdit, onDelete, onPin, onArchive }) => {
    const colorStyle = NOTE_COLORS[note.color] || NOTE_COLORS.default

    return (
        <div
            className={`note-card ${note.isPinned ? 'pinned' : ''}`}
            style={{
                background: colorStyle.bg,
                borderColor: colorStyle.border
            }}
        >
            <div className="note-card-header">
                <div className="note-card-title-wrap">
                    <h3 className="note-card-title">{note.title}</h3>
                    <span className="note-card-date">{formatDate(note.createdAt)}</span>
                </div>
                <button
                    className={`pin-btn ${note.isPinned ? 'is-pinned' : ''}`}
                    onClick={onPin}
                    title={note.isPinned ? 'Unpin' : 'Pin'}
                >
                    {note.isPinned ? <MdPushPin /> : <MdOutlinePushPin />}
                </button>
            </div>

            <p className="note-card-content">
                {note.content.length > 150 ? note.content.slice(0, 150) + '…' : note.content}
            </p>

            {note.tags?.length > 0 && (
                <div className="note-tags">
                    {note.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="note-tag">#{tag}</span>
                    ))}
                    {note.tags.length > 3 && <span className="note-tag">+{note.tags.length - 3}</span>}
                </div>
            )}

            <div className="note-card-footer">
                <div className="note-actions">
                    <button className="action-btn edit-btn" onClick={onEdit} title="Edit">
                        <MdCreate />
                    </button>
                    <button className="action-btn archive-btn" onClick={onArchive} title={note.isArchived ? 'Unarchive' : 'Archive'}>
                        {note.isArchived ? <MdUnarchive /> : <MdArchive />}
                    </button>
                    <button className="action-btn delete-btn" onClick={onDelete} title="Delete">
                        <MdDelete />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default NoteCard
