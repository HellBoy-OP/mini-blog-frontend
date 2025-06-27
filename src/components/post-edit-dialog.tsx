import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { postSchema } from "@/lib/schema";
import { Post } from "@/lib/types";
import { updatePost } from "@/server";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditIcon } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "./ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel } from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";



interface Props {
    isLoading: boolean;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
    setPostsList: Dispatch<SetStateAction<Post[]>>
    post: Post;
}

export const PostEditDialog = ({ post, isLoading, setIsLoading, setPostsList }: Props) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof postSchema>>({
        resolver: zodResolver(postSchema),
        defaultValues: {
            id: post.id,
            title: post.title,
            body: post.body,
        }
    });

    const onSubmit = async (data: z.infer<typeof postSchema>) => {
        setIsLoading(true);
        try {
            const response = await updatePost(data);
            if (response.success) {
                setPostsList(prevPosts => prevPosts.map(p => p.id === data.id ? { ...p, ...data } : p));
                toast.success("Post updated successfully!");
                setOpen(false);
                // form.reset();
            } else {
                toast.error(response.message || "Failed to update post.");
            }
        } catch (error) {
            console.error("Error updating post:", error);
            toast.error("An error occurred while updating the post.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-24 bg-emerald-600 hover:bg-emerald-700">
                    <EditIcon />
                    <span className="font-semibold tracking-wide text-emerald-200">Edit</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="">
                <DialogHeader>
                    <DialogTitle className="text-center text-foreground">Edit Post</DialogTitle>
                    <DialogDescription className="text-center">{`You're editing the post with Id: ${post.id}`}</DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="flex flex-col gap-5 text-foreground">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Title</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter post title" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="body"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Body</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Enter post body" rows={10} {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />

                            <div className="flex items-center justify-end gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="bg-muted hover:bg-muted/80"
                                    onClick={() => setOpen(false)}
                                    disabled={isLoading}
                                >
                                    Cancel
                                </Button>

                                <Button
                                    type="submit"
                                    className="bg-emerald-600 hover:bg-emerald-700"
                                    disabled={isLoading}
                                >
                                    <span className="font-semibold tracking-wide text-emerald-200">Save</span>
                                </Button>
                            </div>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}