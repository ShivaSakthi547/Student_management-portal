export const generateRiskProfile = (cgpa, attendance) => {
    let riskLevel = 'Low';
    let recommendations = [];

    // For new students with 0 CGPA, calculate risk only based on attendance.
    const isNewStudent = cgpa === 0;

    if ((!isNewStudent && cgpa < 6.0) || attendance < 60) {
        riskLevel = 'High';
        recommendations = [
            'Attend remedial classes',
            'Complete weekly quizzes',
            'Increase attendance immediately',
            'Schedule meeting with academic advisor'
        ];
    } else if ((!isNewStudent && cgpa >= 6.0 && cgpa <= 7.5) || (attendance >= 60 && attendance <= 75)) {
        riskLevel = 'Medium';
        recommendations = [
            'Practice previous papers',
            'Improve assignment completion',
            'Participate in study groups'
        ];
    } else {
        riskLevel = 'Low';
        recommendations = [
            'Participate in competitive coding',
            'Explore research projects',
            'Start internship preparation',
            'Mentor peers'
        ];
    }

    return { riskLevel, recommendations };
};
