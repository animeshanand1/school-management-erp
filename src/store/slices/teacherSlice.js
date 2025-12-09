import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    teachers: [
        { id: 'T001', name: 'Sarah Wilson', subject: 'Mathematics', email: 'sarah.w@school.com', phone: '+1 234 567 890', status: 'Active', avatar: 'https://github.com/mdo.png', qualification: 'M.Sc. Mathematics' },
        { id: 'T002', name: 'Mike Johnson', subject: 'Science', email: 'mike.j@school.com', phone: '+1 987 654 321', status: 'Active', avatar: 'https://github.com/twbs.png', qualification: 'Ph.D. Physics' },
        { id: 'T003', name: 'Emily Davis', subject: 'English', email: 'emily.d@school.com', phone: '+1 555 123 456', status: 'On Leave', avatar: null, qualification: 'M.A. English' },
        { id: 'T004', name: 'James Brown', subject: 'History', email: 'james.b@school.com', phone: '+1 444 777 888', status: 'Active', avatar: null, qualification: 'M.A. History' },
        { id: 'T005', name: 'Jessica Taylor', subject: 'Computer Science', email: 'jessica.t@school.com', phone: '+1 222 333 444', status: 'Active', avatar: 'https://github.com/mdo.png', qualification: 'M.C.A.' },
    ],
    loading: false,
    error: null,
};

const teacherSlice = createSlice({
    name: 'teachers',
    initialState,
    reducers: {
        addTeacher: (state, action) => {
            state.teachers.unshift({
                id: `T${Date.now().toString().slice(-3)}`,
                status: 'Active',
                avatar: null,
                ...action.payload
            });
        },
        deleteTeacher: (state, action) => {
            state.teachers = state.teachers.filter(teacher => teacher.id !== action.payload);
        },
        updateTeacher: (state, action) => {
            const index = state.teachers.findIndex(teacher => teacher.id === action.payload.id);
            if (index !== -1) {
                state.teachers[index] = action.payload;
            }
        },
    },
});

export const { addTeacher, deleteTeacher, updateTeacher } = teacherSlice.actions;
export default teacherSlice.reducer;
