import React from "react";
import { Post } from "@/types/type";
import PostCard from "./PostCard";
import { useRouter } from "next/navigation";

interface PostListPageProps {
    posts: Post[];
}

const PostListPage: React.FC<PostListPageProps> = ({ posts }) => {
    const router = useRouter();

    return (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-4xl font-bold text-indigo-800 mb-8 text-center">All Posts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                    <PostCard key={post.id} post={post} onClick={(id) =>  router.push(`/posts/${id}`)} />
                ))}
            </div>
        </div>
    )
}

export default PostListPage;
