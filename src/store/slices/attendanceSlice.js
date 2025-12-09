import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    records: [], // Array to store attendance records
    loading: false,
    error: null,
};

const attendanceSlice = createSlice({
    name: 'attendance',
    initialState,
    reducers: {
        saveAttendance: (state, action) => {
            // action.payload should be { date, class, section, attendance: { studentId: status } }
            // Check if record exists for this date, class, section and update it, or add new
            const { date, class: className, section, attendance } = action.payload;
            const existingIndex = state.records.findIndex(
                r => r.date === date && r.class === className && r.section === section
            );

            if (existingIndex !== -1) {
                state.records[existingIndex] = action.payload;
            } else {
                state.records.push(action.payload);
            }
        },
    },
});

export const { saveAttendance } = attendanceSlice.actions;
export default attendanceSlice.reducer;
