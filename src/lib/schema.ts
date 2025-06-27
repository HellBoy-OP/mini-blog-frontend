import z from "zod";

export const postSchema = z.object({
    id: z.number(),
    title: z.string().min(1, "Title is required").max(100, "Title must be less than 100 characters"),
    body: z.string().min(1, "Body is required"),
})

export const postCreateSchema = postSchema.omit({ id: true });
