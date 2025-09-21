// server/controllers/notesController.js

const ErrorHandler = require('../utils/errorHandler');
const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');

// In-memory data store as required by the task
let notes = [];
let currentId = 1;

// Create a new note --- POST /api/v1/notes
exports.createNote = asyncErrorHandler(async (req, res, next) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return next(new ErrorHandler('Please provide both title and content', 400));
    }

    const newNote = {
        id: currentId++,
        title,
        content,
    };

    notes.push(newNote);
    console.log('Server Notes:', notes); // Result shows on console

    res.status(201).json({
        success: true,
        note: newNote,
    });
});

// Get all notes --- GET /api/v1/notes
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
    res.status(200).json({
        success: true,
        notes,
    });
});

// Get a single note by ID --- GET /api/v1/notes/:id
exports.getNoteById = asyncErrorHandler(async (req, res, next) => {
    const note = notes.find((n) => n.id === parseInt(req.params.id));

    if (!note) {
        return next(new ErrorHandler('Note not found', 404));
    }

    res.status(200).json({
        success: true,
        note,
    });
});

// Update a note by ID --- PUT /api/v1/notes/:id
exports.updateNote = asyncErrorHandler(async (req, res, next) => {
    const { title, content } = req.body;
    const noteIndex = notes.findIndex((n) => n.id === parseInt(req.params.id));

    if (noteIndex === -1) {
        return next(new ErrorHandler('Note not found', 404));
    }

    // Update fields if they are provided in the request
    notes[noteIndex].title = title || notes[noteIndex].title;
    notes[noteIndex].content = content || notes[noteIndex].content;
    
    console.log('Server Notes Updated:', notes); // Result shows on console

    res.status(200).json({
        success: true,
        note: notes[noteIndex],
    });
});

// Delete a note by ID --- DELETE /api/v1/notes/:id
exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
    const noteIndex = notes.findIndex((n) => n.id === parseInt(req.params.id));

    if (noteIndex === -1) {
        return next(new ErrorHandler('Note not found', 404));
    }

    // Remove the note from the array using its index
    notes.splice(noteIndex, 1);
    
    console.log('Server Notes Updated:', notes); // Result shows on console

    res.status(200).json({
        success: true,
        message: 'Note deleted successfully',
    });
});