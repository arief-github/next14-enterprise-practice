"use client"

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Post, Comment } from "@/types/type";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessages";
import PostDetailPage from "./[...slug]/page";
import PostListPage from "./components/PostListPage";

const PostPage: React.FC = () => {
    const params = useParams()
    const slug = Array.isArray(params.slug) ? params.slug : []

    const [posts, setPosts] = useState<Post[]>([]);
    const [post, setPost] = useState<Post | null>(null);
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null)

    const postId = slug[0] ? parseInt(slug[0]) : null;
    const subPath = slug[1]

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)
            setError(null)

            try {
                if (!postId) {
                    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
                    if(!response.ok) throw new Error('Failed to fetch posts');
                    const data: Post[] = await response.json()
                    setPosts(data)
                } else if(subPath === 'comments') {
                    const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
                    if(!postResponse.ok) throw new Error(`Failed to fetch post ${postId}`);
                    const postData: Post = await postResponse.json()
                    setPost(postData)

                    const commentResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
                    if (!commentResponse.ok) throw new Error(`Failed to fetch comments for post ${postId}`)
                    const commentsData: Comment[] = await commentResponse.json()
                    setComments(commentsData);
                } else {
                    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
                    if(!response.ok) throw new Error(`Failed to fetch post ${postId}`)
                    const data: Post = await response.json();
                    setPost(data)
                    setComments([])
                }   
            } catch(err) {
                setError((err as Error).message);
            } finally {
                setLoading(false)
            }
        }

        fetchData();
    }, [postId, subPath])

    if(loading) return <LoadingSpinner />
    if(error) return <ErrorMessage message={error} />

    if(postId && post) {
        return <PostDetailPage post={post} comments={subPath === 'comments' ? comments : []} />
    } else if(!postId && posts.length > 0) {
        return <PostListPage posts={posts} />
    } else {
        return <ErrorMessage message="Post or path not found" />
    }
}

export default PostPage;