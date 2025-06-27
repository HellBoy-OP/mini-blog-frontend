import { ErrorPage } from "@/components/error-page";
import { getAllPosts } from "@/server";
import { HomeClient } from "./client";

export default async function Home() {
    const data = await getAllPosts();

    return (
        <section id="home">
            {data.success && data.posts
                ? <HomeClient posts={data.posts} />
                : <ErrorPage message={data.message} />
            }
        </section>
    );
}
