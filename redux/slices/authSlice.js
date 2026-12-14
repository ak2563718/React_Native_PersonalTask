import { createSlice } from '@reduxjs/toolkit'
import { userRegister } from '../actions/authAction'


const initialState={
    user:{},
    message:null,
    error:null,
    loading:false,
    userLogin:false,
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:()=>{},
    extraReducers:(builder)=>{

        // 1. user Register
        builder.addCase(userRegister.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userRegister.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
        }).addCase(userRegister.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        
    }
})