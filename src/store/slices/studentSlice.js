import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    students: [
        // Class 10 - Section A
        { id: 1, name: 'Alex Johnson', class: '10', section: 'A', parent: 'Robert Johnson', contact: '+1 234 567 890', status: 'Active', avatar: 'https://github.com/mdo.png' },
        { id: 2, name: 'Sarah Smith', class: '10', section: 'A', parent: 'John Smith', contact: '+1 987 654 321', status: 'Active', avatar: 'https://github.com/twbs.png' },
        { id: 101, name: 'David Lee', class: '10', section: 'A', parent: 'Richard Lee', contact: '+1 111 222 333', status: 'Active', avatar: null },
        { id: 102, name: 'Emma Wilson', class: '10', section: 'A', parent: 'Thomas Wilson', contact: '+1 444 555 666', status: 'Active', avatar: null },

        // Class 10 - Section B
        { id: 103, name: 'Lucas Brown', class: '10', section: 'B', parent: 'Harry Brown', contact: '+1 777 888 999', status: 'Active', avatar: null },
        { id: 104, name: 'Olivia Davis', class: '10', section: 'B', parent: 'Jack Davis', contact: '+1 000 111 222', status: 'Active', avatar: null },

        // Class 9 - Section A
        { id: 201, name: 'Ethan Hunt', class: '9', section: 'A', parent: 'Tom Hunt', contact: '+1 333 444 555', status: 'Active', avatar: null },
        { id: 202, name: 'Sophia Turner', class: '9', section: 'A', parent: 'Joe Turner', contact: '+1 666 777 888', status: 'Active', avatar: null },

        // Class 9 - Section B
        { id: 3, name: 'Michael Brown', class: '9', section: 'B', parent: 'Emily Brown', contact: '+1 555 123 456', status: 'Inactive', avatar: null },
        { id: 203, name: 'Liam Neeson', class: '9', section: 'B', parent: 'Bryan Neeson', contact: '+1 999 000 111', status: 'Active', avatar: null },

        // Class 11 - Section A
        { id: 301, name: 'Noah Centineo', class: '11', section: 'A', parent: 'Mark Centineo', contact: '+1 222 333 444', status: 'Active', avatar: null },
        { id: 302, name: 'Lana Condor', class: '11', section: 'A', parent: 'Bob Condor', contact: '+1 555 666 777', status: 'Active', avatar: null },

        // Class 11 - Section C
        { id: 4, name: 'Emily Davis', class: '11', section: 'C', parent: 'William Davis', contact: '+1 444 777 888', status: 'Active', avatar: null },
        { id: 303, name: 'Ross Butler', class: '11', section: 'C', parent: 'John Butler', contact: '+1 888 999 000', status: 'Active', avatar: null },

        // Class 12 - Section A
        { id: 5, name: 'James Wilson', class: '12', section: 'A', parent: 'Jessica Wilson', contact: '+1 222 333 444', status: 'Active', avatar: 'https://github.com/mdo.png' },
        { id: 401, name: 'Chris Hemsworth', class: '12', section: 'A', parent: 'Luke Hemsworth', contact: '+1 123 123 123', status: 'Active', avatar: null },

        // Class 12 - Section B
        { id: 402, name: 'Tom Hiddleston', class: '12', section: 'B', parent: 'James Hiddleston', contact: '+1 456 456 456', status: 'Active', avatar: null },
        { id: 403, name: 'Robert Downey', class: '12', section: 'B', parent: 'Robert Downey Sr.', contact: '+1 789 789 789', status: 'Active', avatar: null },
    ],
    loading: false,
    error: null,
};

const studentSlice = createSlice({
    name: 'students',
    initialState,
    reducers: {
        addStudent: (state, action) => {
            state.students.unshift({
                id: Date.now(),
                status: 'Active',
                avatar: null,
                ...action.payload
            });
        },
        deleteStudent: (state, action) => {
            state.students = state.students.filter(student => student.id !== action.payload);
        },
        updateStudent: (state, action) => {
            const index = state.students.findIndex(student => student.id === action.payload.id);
            if (index !== -1) {
                state.students[index] = action.payload;
            }
        },
    },
});

export const { addStudent, deleteStudent, updateStudent } = studentSlice.actions;
export default studentSlice.reducer;
