"use client";

import { PostCreateDialog } from "@/components/post-create-dialog";
import { PostDeleteDialog } from "@/components/post-delete-dialog";
import { PostEditDialog } from "@/components/post-edit-dialog";
import { Post } from "@/lib/types";
import { useState } from "react";


export const AdminClient = ({ posts }: { posts: Post[] }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [postsList, setPostsList] = useState<Post[]>(posts);

    return (
        <div className="max-w-5xl mx-auto p-5 relative">
            <h1 className="md:text-center font-bold text-2xl">Manage Posts</h1>

            <div className="absolute top-5 right-5">
                <PostCreateDialog
                    isLoading={isLoading}
                    setIsLoading={setIsLoading}
                    setPostsList={setPostsList}
                />
            </div>

            <div className="bg-accent w-full h-[1px] my-5" />

            <div className="flex flex-col gap-5">
                {postsList.map(post => (
                    <div key={post.id} className="w-full max-w-4xl mx-auto p-4 bg-accent/50 rounded-lg border border-border">
                        <h2 className="font-bold text-xl mb-1">{post.title}</h2>
                        <p className="text-muted-foreground">{post.body.slice(0, 100)}...</p>
                        <div className="mt-3 flex items-center justify-end gap-5">
                            <PostEditDialog
                                isLoading={isLoading}
                                setIsLoading={setIsLoading}
                                setPostsList={setPostsList}
                                post={post}
                            />

                            <PostDeleteDialog
                                post={post}
                                isLoading={isLoading}
                                setIsLoading={setIsLoading}
                                setPostsList={setPostsList}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
