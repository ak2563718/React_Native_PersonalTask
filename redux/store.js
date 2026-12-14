import { configureStore } from '@reduxjs/toolkit'
import generalReducer from './slices/generalSlices'
import authReducer from './slices/authSlice'

const store = configureStore({
    reducer:{
        general: generalReducer,
        auth:authReducer,
    }
})
export default store;