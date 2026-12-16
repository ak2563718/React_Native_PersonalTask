import axios from "axios";

const refreshApi = axios.create({
    baseURL:"http://localhost:4000/api",
    timeout:10000,
})

export default refreshApi;