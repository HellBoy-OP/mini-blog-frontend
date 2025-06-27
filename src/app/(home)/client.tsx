"use client";

import { Post } from "@/lib/types";
import Link from "next/link";


export const HomeClient = ({ posts }: { posts: Post[] }) => {
    return (
        <div className="p-5 flex flex-col gap-5">
            <h1 className="text-4xl font-extrabold tracking-wide text-center my-7 text-primary">Mini Blog Posts</h1>
            {posts.map(post => (
                <Link key={post.id} href={`/posts/${post.id}`} className="w-full max-w-3xl mx-auto p-5 bg-accent/50 hover:bg-accent cursor-pointer rounded-xl border border-border">
                    <h2 className="font-bold text-2xl mb-2">
                        {post.title}
                    </h2>
                    <p className="text-muted-foreground">{post.body.slice(0, 100)}...</p>
                </Link>
            ))}
        </div>
    )
}
