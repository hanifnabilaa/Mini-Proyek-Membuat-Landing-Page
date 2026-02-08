import axiosInstance from "../api/axiosInstance";

export const fetchCategoryData = async () => {
    const response = await axiosInstance.get("/category");
    return response.data.category;
};