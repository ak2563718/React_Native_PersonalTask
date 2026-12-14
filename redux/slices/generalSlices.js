import { createSlice } from '@reduxjs/toolkit';

const initialState={
    themeColor : "light",
}

const generalSlice = createSlice({
    name:"dark",
    initialState,
    reducers: {
        toggleTheme: (state,action) =>{
            state.themeColor = action.payload;
        }
    }
})

export const { toggleTheme } = generalSlice.actions;
export default generalSlice.reducer;