import express from 'express';
import {
  createNote,
  getNotes,
  getNoteById,
  editNoteById,
  deleteNoteById
} from './controller.js';

// Inisialisasi router Express
const router = express.Router();

// Route untuk membuat catatan baru
router.post('/notes', createNote);

// Route untuk mendapatkan seluruh catatan
router.get('/notes', getNotes);

// Route untuk mendapatkan catatan spesifik berdasarkan ID
router.get('/notes/:id', getNoteById);

// Route untuk mengubah/memperbarui catatan berdasarkan ID
router.put('/notes/:id', editNoteById);

// Route untuk menghapus catatan berdasarkan ID
router.delete('/notes/:id', deleteNoteById);

export default router;