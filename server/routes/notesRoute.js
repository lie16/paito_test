const express = require('express');
const {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
} = require('../controllers/notesController');

const router = express.Router();

// This route handles getting all notes and creating a new note.
router.route('/notes').get(getAllNotes).post(createNote);

// This route handles actions for a specific note by its ID.
router.route('/notes/:id').get(getNoteById).put(updateNote).delete(deleteNote);

module.exports = router;