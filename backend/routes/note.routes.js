const express = require('express')
const router = express.Router()
const controller = require('../controllers/note.controller')
const auth = require('../middleware/auth')

router.get('/', auth, controller.getNotes)
router.post('/', auth, controller.createNote)
router.patch('/:noteId', auth, controller.editNote)
router.patch('/:noteId/pin', auth, controller.pinNote)
router.patch('/:noteId/archive', auth, controller.archiveNote)
router.delete('/:noteId', auth, controller.deleteNote)
router.get('/tags/all', auth, controller.getAllTags)

module.exports = router
