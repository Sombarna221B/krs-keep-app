const mongoose = require('mongoose')

const noteSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 200
    },
    content: {
        type: String,
        required: true,
        maxlength: 10000
    },
    tags: {
        type: [String],
        default: []
    },
    color: {
        type: String,
        default: 'default',
        enum: ['default', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink']
    },
    isPinned: {
        type: Boolean,
        default: false
    },
    isArchived: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

noteSchema.index({ userId: 1, isPinned: -1, createdAt: -1 })
noteSchema.index({ userId: 1, title: 'text', content: 'text' })

const NoteModel = mongoose.model('Note', noteSchema)
module.exports = NoteModel
