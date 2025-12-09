import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    exams: [
        { id: 1, name: 'Mid-Term Examination', class: '10', section: 'All', subject: 'All', date: '2024-10-15', status: 'Scheduled' },
        { id: 2, name: 'Final Examination', class: '12', section: 'All', subject: 'All', date: '2025-03-10', status: 'Upcoming' },
        { id: 3, name: 'Unit Test 1', class: '9', section: 'A', subject: 'Mathematics', date: '2024-08-20', status: 'Completed' },
        { id: 4, name: 'Science Quiz', class: '11', section: 'B', subject: 'Physics', date: '2024-09-05', status: 'Completed' },
        { id: 5, name: 'English Proficiency Test', class: '10', section: 'All', subject: 'English', date: '2024-11-25', status: 'Scheduled' },
    ],
    loading: false,
    error: null,
};

const examSlice = createSlice({
    name: 'exams',
    initialState,
    reducers: {
        addExam: (state, action) => {
            state.exams.unshift({
                id: Date.now(),
                status: 'Scheduled',
                ...action.payload
            });
        },
        deleteExam: (state, action) => {
            state.exams = state.exams.filter(exam => exam.id !== action.payload);
        },
        updateExam: (state, action) => {
            const index = state.exams.findIndex(exam => exam.id === action.payload.id);
            if (index !== -1) {
                state.exams[index] = action.payload;
            }
        },
    },
});

export const { addExam, deleteExam, updateExam } = examSlice.actions;
export default examSlice.reducer;
