import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
if (!BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not defined in the environment variables.");
}

const adminApi = axios.create({
    baseURL: BASE_URL + "/admin/posts",
    headers: {
        "Content-Type": "application/json",
    },
});

export default adminApi;
