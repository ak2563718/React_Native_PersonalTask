import { createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../lib/api'


const baseUri = process.env.EXPO_PUBLIC_API_URL;
// 1. Create a Task 
export const addTask = createAsyncThunk(
    'task/create',
    async(form, { rejectWithValue })=>{
        try {
            const { data } = await api.post(`${baseUri}/task`,form,{
                headers: {
                    'Content-Type': "application/json",
                },
                withCredentials:true,
            })
            console.log(data);
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)

// 2. get user Task
export const getUserTask = createAsyncThunk(
    'task/get',
    async(_, { rejectWithValue })=>{
        try {
            const { data } = await api.get('/task',{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || 'something went wrong')
        }
    }
)

// 3. update Task
export const updateTask = createAsyncThunk(
    'task/update',
    async({form, id}, { rejectWithValue })=>{
        try {
            const { data } = await api.patch(`/task/${id}`,form,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || 'something went wrong')
        }
    }
)

// 4. delete Task
export const deleteTask = createAsyncThunk(
    'task/delete',
    async(id, { rejectWithValue })=>{
        try {
            const { data } = await api.delete(`/task/${id}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            }) 
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || 'something went wrong')
        }
    }
)

// 5. toggle task
export const toggleTask = createAsyncThunk(
    'task/toggle',
    async({id,completed}, { rejectWithValue })=>{
        try {
            const { data } = await api.patch(`/task/${id}/toggle`,completed,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || 'something went wrong')
        }
    }
)

// 6. Get Single Task
export const getTask = createAsyncThunk(
    'get/singleTask',
    async(id , { rejectWithValue } )=>{
        try {
            const { data } = await api.get(`/task/${id}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || error.message || "something went wrong")
        }
    }
)