import { configureStore } from '@reduxjs/toolkit'
import generalReducer from './slices/generalSlices'
import authReducer from './slices/authSlice'
import taskReducer from './slices/taskSlice'

const store = configureStore({
    reducer:{
        general: generalReducer,
        auth:authReducer,
        task:taskReducer,
    }
})
export default store;