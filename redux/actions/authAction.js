import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';
import * as SecureStore from 'expo-secure-store'

const baseUri = 'http://{localhost}:4000/api';

// 1. User Register Thunk
export const userRegister = createAsyncThunk(
    'user/register',
    async(form, { rejectWithValue }) =>{
        try {
            const { data } = await axios.post(`${baseUri}/signup`,form,{
                headers:{'Content-Type': 'application/json' },
                withCredentials:true, 
            })
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)

// 2. User Login Thunk
export const userLogin = createAsyncThunk(
    'user/login',
    async(form, { rejectWithValue })=>{
        try {
            const { data } = await axios.post(`${baseUri}/login`, form, {
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            await SecureStore.setItemAsync("refreshToken", data.refreshToken);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)

// 3. User logout Thunk
export const userLogout = createAsyncThunk(
    'user/logout',
    async(refreshToken, { rejectWithValue })=>{
        try {
            const { data } = await axios.post(`${baseUri}/logout`, refreshToken,{
                withCredentials:true,
                headers:{'Content-Type':'application/json'},
            })
            await SecureStore.deleteItemAsync('refreshToken');
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)

// 4. refreshToken rotation Thunk
export const userRefreshToken = createAsyncThunk(
    'user/refreshToken',
    async( refreshToken, { rejectWithValue})=>{
        try {
            await SecureStore.deleteItemAsync('refreshToken');
            const { data } = await axios.post(`${baseUri}/refresh-token`, refreshToken, {
                withCredentials:true,
                headers:{'Content-Type':'application/json'},
            })
            await SecureStore.setItemAsync("refreshToken", data.refreshToken);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)