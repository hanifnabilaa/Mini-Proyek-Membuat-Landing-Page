import axiosInstance from "../api/axiosInstance"


export const fetchHeroData = async () => {
    const response = await axiosInstance.get("/header");
    return response.data;
};