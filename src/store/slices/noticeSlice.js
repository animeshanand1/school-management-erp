import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    notices: [
        {
            id: 1,
            title: 'Annual Sports Day',
            content: 'The Annual Sports Day will be held on 25th December. All students are requested to register for events by 20th December.',
            date: '2023-12-01',
            author: 'Admin',
            type: 'Event'
        },
        {
            id: 2,
            title: 'Winter Vacation',
            content: 'The school will remain closed for winter vacation from 1st January to 15th January.',
            date: '2023-12-05',
            author: 'Principal',
            type: 'Holiday'
        },
        {
            id: 3,
            title: 'Exam Schedule',
            content: 'The mid-term examination schedule has been released. Please check the notice board for details.',
            date: '2023-11-28',
            author: 'Exam Cell',
            type: 'Academic'
        }
    ],
    loading: false,
    error: null,
};

const noticeSlice = createSlice({
    name: 'notices',
    initialState,
    reducers: {
        addNotice: (state, action) => {
            state.notices.unshift({
                id: Date.now(),
                ...action.payload,
                date: new Date().toISOString().split('T')[0]
            });
        },
        deleteNotice: (state, action) => {
            state.notices = state.notices.filter(notice => notice.id !== action.payload);
        },
        updateNotice: (state, action) => {
            const index = state.notices.findIndex(notice => notice.id === action.payload.id);
            if (index !== -1) {
                state.notices[index] = action.payload;
            }
        },
    },
});

export const { addNotice, deleteNotice, updateNotice } = noticeSlice.actions;
export default noticeSlice.reducer;
