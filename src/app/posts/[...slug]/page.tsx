"use client"

import React, { useState, useCallback } from "react";
import { Post, Comment } from "@/types/type"
import Modal from "@/components/Modal";
import { useRouter } from "next/navigation";

interface PostDetailPageProps {
    post: Post;
    comments: Comment[];
}

const PostDetailPage: React.FC<PostDetailPageProps> = ({ post, comments }) => {
    const router = useRouter();
    const [showModal, setShowModal] = useState<boolean>(false);

    const handleCopy = useCallback((text: string) => {
        try {
            const textarea = document.createElement('textarea');
            textarea.value = text
            document.body.appendChild(textarea)
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea)
            setShowModal(true)
        } catch(err) {
            console.error('Failed to copy text: ', err)
        
            setShowModal(true)
        }
    }, [])

    if (!post) return <p>Post not found</p>

    return (
        <div className="bg-white rounded-xl shadow-lg p-8">
            <button
                onClick={() => router.push('/posts')}
                className="mb-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition duration-200 flex items-center space-x-2"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left">
                    <path d="m12 19-7-7 7-7" />
                    <path d="M19 12H5" />
                </svg>
                <span>Back to Posts</span>
            </button>

            <h2 className="text-4xl font-bold text-indigo-800 mb-4">{post.title}</h2>
      <p className="text-gray-700 text-lg leading-relaxed mb-6">{post.body}</p>

      <div className="flex items-center space-x-4 mb-8">
        <span className="text-sm text-gray-500">Post ID: {post.id}</span>
        <span className="text-sm text-gray-500">User ID: {post.userId}</span>
        <button
          onClick={() => handleCopy(post.body)}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition duration-200"
        >
          Copy Post Body
        </button>
      </div>

      <h3 className="text-2xl font-semibold text-indigo-700 mb-4 border-b pb-2">Comments ({comments.length})</h3>
            {comments.length > 0 ? (
                <div className="space-y-4">
                {comments.map((comment) => (
                    <div key={comment.id} className="bg-gray-50 rounded-lg p-4 shadow-sm border border-gray-100">
                    <p className="font-semibold text-gray-800">{comment.name}</p>
                    <p className="text-sm text-gray-600 mb-2">{comment.email}</p>
                    <p className="text-gray-700">{comment.body}</p>
                    </div>
                ))}
                </div>
            ) : (
                <p className="text-gray-600">No comments found for this post.</p>
            )}

            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Copied">
                <p>Post body has been copied to your clipboard</p>
            </Modal>
        </div>
    )
}

export default PostDetailPage