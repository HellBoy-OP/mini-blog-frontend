"use client";

import { Post } from "@/lib/types";
import { ArrowLeftCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";


export const PostClient = ({ post }: { post: Post }) => {
    const router = useRouter();

    return (
        <div className="max-w-5xl mx-auto px-5 flex flex-col py-2">
            <button
                className="w-fit flex items-center justify-center gap-x-2 p-2 rounded-lg hover:bg-accent"
                onClick={() => router.back()}
            >
                <ArrowLeftCircleIcon className="size-6" />
                <span className="text-base font-medium">Go back</span>
            </button>

            <h1 className="text-2xl md:text-3xl font-bold my-5 text-center">
                {post.title}
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-7">
                {post.body}
            </p>
        </div>
    )
}
