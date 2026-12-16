import { createSlice } from '@reduxjs/toolkit'
import { userLogin, userLogout, userRefreshToken, userRegister } from '../actions/authAction'


const initialState={
    user:{},
    message:null,
    error:null,
    loading:false,
    islogin:false,
    accessToken:null,
}

const authSlice = createSlice({
    name:"auth",
    initialState,
    reducers:{
        setAccessToken:(state,action)=>{
            state.accessToken = action.payload;
        }
    },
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

        // 2. user Login
        builder.addCase(userLogin.pending, (state, action)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogin.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.user = action.payload.data;
            state.islogin = true;
            state.accessToken = action.payload.accessToken;
        }).addCase(userLogin.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 3. user Logout
        builder.addCase(userLogout.pending, (state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogout.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.islogin = false;
            state.user = {};
        }).addCase(userLogout.rejected,(state,action)=>{
            state.error = action.payload;
            state.loading = false;
        });

        // 4. user refreshToken rotation
        builder.addCase(userRefreshToken.pending, (state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userRefreshToken.fulfilled, (state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.accessToken = action.payload.accessToken;
            state.islogin = true;
            state.user = action.payload.data;
        }).addCase(userRefreshToken.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })
    }
});

export const { setAccessToken } = authSlice.actions;
export default authSlice.reducer;