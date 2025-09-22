import express from 'express';
import * as ctrl from '../controllers/notesController.js';

const router = express.Router();

router.post('/', ctrl.createNote);
router.get('/', ctrl.getNotes);
router.get('/:id', ctrl.getNote);
router.put('/:id', ctrl.updateNote);
router.delete('/:id', ctrl.deleteNote);

export default router;
