import mongoose from 'mongoose';

const studentSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        rollNumber: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String, required: true },
        department: { type: String, required: true },
        batch: { type: String, required: true },
        semester: { type: Number, required: true },
        gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
        attendancePercentage: { type: Number, required: true, min: 0, max: 100 },
        cgpa: { type: Number, required: true, min: 0, max: 10 },
        riskLevel: { type: String, enum: ['High', 'Medium', 'Low', 'Pending'], default: 'Pending' },
    },
    {
        timestamps: true,
    }
);

const Student = mongoose.model('Student', studentSchema);
export default Student;
