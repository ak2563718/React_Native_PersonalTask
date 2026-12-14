import { configureStore } from '@reduxjs/toolkit'
import generalReducer from './slices/generalSlices'
const store = configureStore({
    reducer:{
        general: generalReducer,
    }
})
export default store;