import { ErrorPage } from "@/components/error-page";
import { getPostById } from "@/server";
import { PostClient } from "./client";


interface Props {
    params: Promise<{ id: string }>;
}

export default async function Page({ params }: Props) {
    const { id } = await params;

    const data = await getPostById(parseInt(id));

    return (
        <section id="posts">
            {data.success && data.post
                ? <PostClient post={data.post} />
                : <ErrorPage message={data.message} />
            }
        </section>
    );
}
