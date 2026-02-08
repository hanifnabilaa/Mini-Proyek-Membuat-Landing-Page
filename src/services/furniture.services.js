import axiosInstance from "../api/axiosInstance";

export const fetchFurnitureData = async () => {
    const response = await axiosInstance.get("/data");
    return response.data;
};