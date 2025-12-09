import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    marks: [], // Array of { examId, studentId, marksObtained, remarks }
    loading: false,
    error: null,
};

const marksSlice = createSlice({
    name: 'marks',
    initialState,
    reducers: {
        saveMarks: (state, action) => {
            // action.payload is an array of marks objects or a single object
            // Let's assume it receives an array of { examId, studentId, marksObtained, remarks }
            const newMarks = Array.isArray(action.payload) ? action.payload : [action.payload];

            newMarks.forEach(newMark => {
                const index = state.marks.findIndex(
                    m => m.examId === newMark.examId && m.studentId === newMark.studentId
                );

                if (index !== -1) {
                    state.marks[index] = { ...state.marks[index], ...newMark };
                } else {
                    state.marks.push(newMark);
                }
            });
        },
    },
});

export const { saveMarks } = marksSlice.actions;
export default marksSlice.reducer;
