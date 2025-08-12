import { Post } from "@/types/type"
import React from "react";

interface PostCardProps {
    post: Post;
    onClick: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => (
    <div className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200" onClick={() => onClick(post.id)}>
         <h3 className="text-xl font-bold text-indigo-700 mb-2 truncate">{post.title}</h3>
         <p className="text-gray-600 text-sm line-clamp-3">{post.body}</p>
         <span className="text-xs text-gray-500 mt-2 block">Post ID: {post.id}</span>
    </div>
)

export default PostCard;