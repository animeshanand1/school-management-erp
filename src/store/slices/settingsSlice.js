import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    appName: 'ERP System',
    appLogo: '', // Empty string means use default bootstrap icon
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        updateSettings: (state, action) => {
            const { appName, appLogo } = action.payload;
            state.appName = appName;
            state.appLogo = appLogo;
        },
    },
});

export const { updateSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
