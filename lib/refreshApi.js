import axios from "axios";

const baseURL = process.env.EXPO_PUBLIC_API_URL;
const refreshApi = axios.create({
    baseURL,
    timeout:10000,
})

export default refreshApi;