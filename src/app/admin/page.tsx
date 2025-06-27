import { ErrorPage } from "@/components/error-page";
import { getAllPosts } from "@/server";
import { AdminClient } from "./client";

export default async function Page() {
    const data = await getAllPosts();

    return (
        <section id="admin">
            {data.success && data.posts
                ? <AdminClient posts={data.posts} />
                : <ErrorPage message={data.message} />
            }
        </section>
    )
}