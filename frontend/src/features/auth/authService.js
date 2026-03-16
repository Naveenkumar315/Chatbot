import API from "./api";

export const signupUser = async (data) => {
    const response = await API.post("/auth/signup", data);
    return response.data;
};

export const loginUser = async (data) => {
    console.log(`login User: ${import.meta.env.VITE_BACKEND_URL}/api/auth/login`);
    console.log(`${API}/api/auth/login`);

    const response = await API.post("/auth/login", data);
    return response.data;
};


export const forgotPassword = async (data) => {
    const response = await API.post("/auth/forgot-password", data);
    return response.data;
}
export const updatePassword = async (data) => {
    const response = await API.post("/auth/update-password", data);
    return response.data;
}