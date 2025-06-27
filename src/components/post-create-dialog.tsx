import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { postCreateSchema } from "@/lib/schema";
import { Post } from "@/lib/types";
import { createPost } from "@/server";
import { zodResolver } from "@hookform/resolvers/zod";
import { NotebookPenIcon } from "lucide-react";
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
}

export const PostCreateDialog = ({ isLoading, setIsLoading, setPostsList }: Props) => {
    const [open, setOpen] = useState(false);

    const form = useForm<z.infer<typeof postCreateSchema>>({
        resolver: zodResolver(postCreateSchema),
        defaultValues: {
            title: "",
            body: "",
        }
    });

    const onSubmit = async (data: z.infer<typeof postCreateSchema>) => {
        setIsLoading(true);
        try {
            const response = await createPost(data);
            if (response.success && response.post) {
                setPostsList(prevPosts => [...prevPosts, response.post]);
                toast.success("Post created successfully!");
                setOpen(false);
                form.reset();
            } else {
                toast.error(response.message || "Failed to create post.");
            }
        } catch (error) {
            console.error("Error creating post:", error);
            toast.error("An error occurred while creating the post.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className="bg-accent p-2 rounded-md flex items-center justify-center gap-1">
                    <NotebookPenIcon className="size-4 md:size-5" />
                    <span className="text-sm md:text-base font-semibold">Create</span>
                </button>
            </DialogTrigger>
            <DialogContent className="">
                <DialogHeader>
                    <DialogTitle className="text-center text-foreground">Create Post</DialogTitle>
                    <DialogDescription className="text-center">{`You're creating a new post`}</DialogDescription>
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