const NoteModel = require('../models/note.model')

const getNotes = async (req, res) => {
    try {
        const { search, tag, archived } = req.query
        const filter = {
            userId: req.user.userId,
            isArchived: archived === 'true' ? true : false
        }

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: 'i' } },
                { content: { $regex: search, $options: 'i' } }
            ]
        }
        if (tag) {
            filter.tags = { $in: [tag] }
        }

        const notes = await NoteModel.find(filter).sort({ isPinned: -1, createdAt: -1 })
        res.status(200).json({ notes, count: notes.length })
    } catch (e) {
        console.error('Get notes error:', e)
        res.status(500).json({ error: 'Server error fetching notes' })
    }
}

const createNote = async (req, res) => {
    const { title, content, tags, color } = req.body
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' })
    }
    try {
        const newNote = new NoteModel({
            title: title.trim(),
            content: content.trim(),
            tags: tags || [],
            color: color || 'default',
            userId: req.user.userId
        })
        await newNote.save()
        res.status(201).json({ message: 'Note created', note: newNote })
    } catch (e) {
        console.error('Create note error:', e)
        res.status(500).json({ error: 'Server error creating note' })
    }
}

const editNote = async (req, res) => {
    const { noteId } = req.params
    const { title, content, tags, color } = req.body
    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' })
    }
    try {
        const note = await NoteModel.findOne({ _id: noteId, userId: req.user.userId })
        if (!note) return res.status(404).json({ error: 'Note not found' })

        note.title = title.trim()
        note.content = content.trim()
        if (tags !== undefined) note.tags = tags
        if (color !== undefined) note.color = color
        await note.save()
        res.status(200).json({ message: 'Note updated', note })
    } catch (e) {
        console.error('Edit note error:', e)
        res.status(500).json({ error: 'Server error updating note' })
    }
}

const pinNote = async (req, res) => {
    const { noteId } = req.params
    try {
        const note = await NoteModel.findOne({ _id: noteId, userId: req.user.userId })
        if (!note) return res.status(404).json({ error: 'Note not found' })
        note.isPinned = !note.isPinned
        await note.save()
        res.status(200).json({ message: note.isPinned ? 'Note pinned' : 'Note unpinned', note })
    } catch (e) {
        res.status(500).json({ error: 'Server error' })
    }
}

const archiveNote = async (req, res) => {
    const { noteId } = req.params
    try {
        const note = await NoteModel.findOne({ _id: noteId, userId: req.user.userId })
        if (!note) return res.status(404).json({ error: 'Note not found' })
        note.isArchived = !note.isArchived
        if (note.isArchived) note.isPinned = false
        await note.save()
        res.status(200).json({ message: note.isArchived ? 'Note archived' : 'Note unarchived', note })
    } catch (e) {
        res.status(500).json({ error: 'Server error' })
    }
}

const deleteNote = async (req, res) => {
    const { noteId } = req.params
    try {
        const note = await NoteModel.findOneAndDelete({ _id: noteId, userId: req.user.userId })
        if (!note) return res.status(404).json({ error: 'Note not found' })
        res.status(200).json({ message: 'Note deleted' })
    } catch (e) {
        res.status(500).json({ error: 'Server error' })
    }
}

const getAllTags = async (req, res) => {
    try {
        const notes = await NoteModel.find({ userId: req.user.userId }, 'tags')
        const allTags = [...new Set(notes.flatMap(n => n.tags))].filter(Boolean).sort()
        res.status(200).json({ tags: allTags })
    } catch (e) {
        res.status(500).json({ error: 'Server error' })
    }
}

module.exports = { getNotes, createNote, editNote, pinNote, archiveNote, deleteNote, getAllTags }
