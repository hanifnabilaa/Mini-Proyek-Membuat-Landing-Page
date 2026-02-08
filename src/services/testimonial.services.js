import axiosInstance from "../api/axiosInstance";

export const fetchTestimonialData = async () => {
    const response = await axiosInstance.get("/testimonials");
    return response.data.testimonials;
};