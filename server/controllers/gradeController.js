import Grade from '../models/Grade.js';
import Student from '../models/Student.js';
import Subject from '../models/Subject.js';
import { generateRiskProfile } from '../utils/riskDetector.js';

// @desc    Save grades and calculate semester CGPA
// @route   POST /api/grades
// @access  Private/Admin
export const saveGrades = async (req, res) => {
    try {
        const { studentId, semester, grades } = req.body;
        // grades is an array of { subjectId, gradePoints }

        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        // Upsert grades
        for (const grade of grades) {
            await Grade.findOneAndUpdate(
                { studentId, subjectId: grade.subjectId, semester },
                { gradePoints: grade.gradePoints },
                { upsert: true, new: true }
            );
        }

        // Calculate CGPA
        // 1. Fetch all grades for this student and semester
        const allGrades = await Grade.find({ studentId, semester }).populate('subjectId');
        
        let totalCredits = 0;
        let totalGradePoints = 0;

        allGrades.forEach(g => {
            const credits = g.subjectId.credits;
            totalCredits += credits;
            totalGradePoints += (g.gradePoints * credits);
        });

        const calculatedCgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : 0;
        const newCgpa = parseFloat(calculatedCgpa);

        // Update Student
        const { riskLevel } = generateRiskProfile(newCgpa, student.attendancePercentage);
        student.cgpa = newCgpa;
        student.riskLevel = riskLevel;
        await student.save();

        res.status(200).json({
            message: 'Grades saved successfully',
            calculatedCgpa: newCgpa,
            riskLevel
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get grades for a specific student and semester
// @route   GET /api/grades/:studentId/:semester
// @access  Private
export const getStudentGrades = async (req, res) => {
    try {
        const { studentId, semester } = req.params;
        const grades = await Grade.find({ studentId, semester }).populate('subjectId');
        res.json(grades);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
