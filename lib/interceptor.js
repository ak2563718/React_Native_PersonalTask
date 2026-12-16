import api from "./api";
import refreshApi from "./refreshApi";

import { setAccessToken } from "../redux/slices/authSlice";
import { userLogout } from "../redux/actions/authAction"; 
import store from '../redux/store'

// request interceptor
api.interceptors.request.use(
    (config)=>{
        const accessToken = store.getState().auth.accessToken;
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// response interceptore
api.interceptors.response.use(
    (response) => response,
    async(error) =>{
        const originalRequest = error.config;
        if(error.response?.status === 401 && originalRequest && !originalRequest._retry){
            originalRequest._retry = true;
            try {
                const response = await refreshApi.post('/access-token');
                const newAccessToken = response?.data?.accessToken;
                store.dispatch(setAccessToken(newAccessToken));
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
                return api(originalRequest);
            } catch (responseError) {
                store.dispatch(userLogout());
                return Promise.reject(refreshError)
            }
        }
        return Promise.reject(error);
    }
)