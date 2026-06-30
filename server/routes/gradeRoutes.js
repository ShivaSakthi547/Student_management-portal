import express from 'express';
import { saveGrades, getStudentGrades } from '../controllers/gradeController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, admin, saveGrades);
router.get('/:studentId/:semester', protect, getStudentGrades);

export default router;
