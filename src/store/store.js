import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './slices/uiSlice';
import noticeReducer from './slices/noticeSlice';
import studentReducer from './slices/studentSlice';
import teacherReducer from './slices/teacherSlice';
import attendanceReducer from './slices/attendanceSlice';
import examReducer from './slices/examSlice';
import marksReducer from './slices/marksSlice';
import settingsReducer from './slices/settingsSlice';

export const store = configureStore({
    reducer: {
        ui: uiReducer,
        notices: noticeReducer,
        students: studentReducer,
        teachers: teacherReducer,
        attendance: attendanceReducer,
        exams: examReducer,
        marks: marksReducer,
        settings: settingsReducer,
    },
});
