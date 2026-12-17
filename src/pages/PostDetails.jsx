import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../blog.css'

function PostDetails() {
    const { id } = useParams();
    const [post, setPost] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/posts/${id}`);
                setPost(response.data);
            } catch (error) {
                console.error("Error fetching post:", error);
            }
        };
        fetchPost();
    }, [id]);

    return (
        <div className="post-details">
            {post && (
                <div>
                    <h1>{post.title}</h1>
                    <img src={post.image} alt="Article" />
                    <p>{post.content}</p>
                </div>
            )}
        </div>
    );
}

export default PostDetails;