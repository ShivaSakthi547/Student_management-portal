import mongoose from 'mongoose';

const subjectSchema = mongoose.Schema(
    {
        subjectName: { type: String, required: true },
        subjectCode: { type: String, required: true, unique: true },
        department: { type: String, required: true },
        semester: { type: Number, required: true },
        credits: { type: Number, required: true },
        facultyName: { type: String, required: true },
    },
    {
        timestamps: true,
    }
);

const Subject = mongoose.model('Subject', subjectSchema);
export default Subject;
