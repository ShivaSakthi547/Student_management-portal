import mongoose from 'mongoose';

const gradeSchema = mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Student',
        },
        subjectId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Subject',
        },
        semester: {
            type: Number,
            required: true,
        },
        gradePoints: {
            type: Number,
            required: true,
            min: 0,
            max: 10,
        },
    },
    {
        timestamps: true,
    }
);

// Ensure a student can only have one grade per subject per semester
gradeSchema.index({ studentId: 1, subjectId: 1, semester: 1 }, { unique: true });

const Grade = mongoose.model('Grade', gradeSchema);
export default Grade;
