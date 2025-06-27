import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Post } from "@/lib/types";
import { deletePost } from "@/server";
import { TrashIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";



interface Props {
    post: Post;
    isLoading: boolean;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
    setPostsList: Dispatch<SetStateAction<Post[]>>
}

export const PostDeleteDialog = ({ post, isLoading, setIsLoading, setPostsList }: Props) => {
    const [open, setOpen] = useState(false);

    const handleDeletePost = async () => {
        setIsLoading(true);
        try {
            const data = await deletePost(post.id);
            if (data.success) {
                setPostsList(prevPosts => prevPosts.filter(p => p.id !== post.id));
                toast.success("Post deleted successfully!");
            } else {
                toast.error(data.message || "Failed to delete post.");
            }
        } catch (error) {
            console.error("Error deleting post:", error);
            toast.error("An error occurred while deleting the post.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-24 bg-rose-600 hover:bg-rose-700">
                    <TrashIcon />
                    <span className="font-semibold tracking-wide text-rose-200">Delete</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="">
                <DialogHeader>
                    <DialogTitle className="text-center text-foreground">Delete Post</DialogTitle>
                    <DialogDescription className="text-center">{post.title}</DialogDescription>
                </DialogHeader>

                <div className="flex items-center justify-center gap-5 my-5">
                    <Button
                        variant="outline"
                        className="bg-muted hover:bg-muted/80"
                        onClick={() => setOpen(false)}
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>

                    <Button
                        className="bg-rose-600 hover:bg-rose-700"
                        onClick={handleDeletePost}
                        disabled={isLoading}
                    >
                        <span className="font-semibold tracking-wide text-rose-200">Delete</span>
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}