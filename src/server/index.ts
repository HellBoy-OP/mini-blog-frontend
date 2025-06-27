import adminApi from "@/lib/axios";
import { Post } from "@/lib/types";


interface CreatePostProps {
    title: string;
    body: string;
}

interface UpdatePostProps {
    id: number;
    title?: string;
    body?: string;
}

export const getAllPosts = async () => {
    const res = await adminApi.get("/");

    if (res.status !== 200) {
        return { success: false, message: res.data.message };
    }

    const posts: Post[] = res.data.posts;

    return { success: true, message: res.data.message, posts };
};

export const getPostById = async (id: number) => {
    const res = await adminApi.get(`/${id}`);

    if (res.status !== 200) {
        return { success: false, message: res.data.message };
    }

    const post: Post = res.data.post;

    return { success: true, message: res.data.message, post };
}

export const createPost = async (data: CreatePostProps) => {
    const res = await adminApi.post("/", JSON.stringify(data));

    if (res.status !== 201) {
        return { success: false, message: res.data.message };
    }

    const post: Post = res.data.post;

    return { success: true, message: res.data.message, post };
};

export const updatePost = async ({ id, body, title }: UpdatePostProps) => {
    const data = JSON.stringify({ body, title });
    const res = await adminApi.put(`/${id}`, data);

    if (res.status !== 200) {
        return { success: false, message: res.data.message };
    }

    const post: Post = res.data.post;

    return { success: true, message: res.data.message, post };
};

export const deletePost = async (id: number) => {
    const res = await adminApi.delete(`/${id}`);

    if (res.status !== 200) {
        return { success: false, message: res.data.message };
    }

    return { success: true, message: res.data.message };
};
