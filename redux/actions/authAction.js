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