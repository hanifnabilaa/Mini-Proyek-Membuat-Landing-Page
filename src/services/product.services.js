import axiosInstance from "../api/axiosInstance";

export const getProducts = async () => {
    const response = await axiosInstance.get("/products");
    console.log(response.data.products);
    return response.data.products;
};
