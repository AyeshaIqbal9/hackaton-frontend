import axios from "axios";

// Set your backend URL here
const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Automatically attach token to requests if present
API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;
