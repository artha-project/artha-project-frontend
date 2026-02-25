import axiosInstance from "./axiosInstance";
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:4000/api",
    headers: {
        "Content-Type": "application/json",
    },
});


export const registerUser = async (payload) => {
    const res = await API.post("/auth/register", payload);
    return res;
};


export const loginUser = async (data) => {
    const res = await axiosInstance.post("/auth/login", data);
    return res.data;
};

export const getProfile = async () => {
    const res = await axiosInstance.get("/auth/me");
    return res.data;
};
