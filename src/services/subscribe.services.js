import axiosInstance from "../api/axiosInstance";


export const subscribe = async (email) => {
    const response = await axiosInstance.post("/subscribe", { email });
    return response.data;
};