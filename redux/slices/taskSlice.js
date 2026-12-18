import { createSlice } from "@reduxjs/toolkit";
import { addTask, deleteTask, getTask, getUserTask, toggleTask, updateTask } from "../actions/taskAction";

const initialState ={
    tasks:[],
    task:{},
    loading:false,
    message:null,
    error:null,
}

const taskSlice = createSlice({
    name:'task',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{

        // 1. Create Task
        builder.addCase(addTask.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(addTask.fulfilled,(state, action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.tasks.unshift(action.payload.data);
        }).addCase(addTask.rejected, (state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 2. Get Task
        builder.addCase(getUserTask.pending, (state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(getUserTask.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.tasks = action.payload.data;
        }).addCase(getUserTask.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 3. Updata Task
        builder.addCase(updateTask.pending, (state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(updateTask.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.tasks = state.tasks.map((t)=>t.id === action.payload.data.id ? action.payload.data :t);
        }).addCase(updateTask.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 4. Delete Task 
        builder.addCase(deleteTask.pending, (state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(deleteTask.fulfilled, (state, action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.tasks = state.tasks.filter((t)=>t.id !== action.payload.data.id)
        }).addCase(deleteTask.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 5. Toggle Task 
        builder.addCase(toggleTask.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(toggleTask.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.tasks = state.tasks.map((t)=>t.id === action.payload.data.id? action.payload.data:t)
        }).addCase(toggleTask.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 6. Get single Task
        builder.addCase(getTask.pending,(state)=>{
            state.loading = true;
            state.error = null;
            state.message = null;
        }).addCase(getTask.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.task = action.payload.data;
        }).addCase(getTask.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })
    }
});

export default taskSlice.reducer;