import {TextField, Button , Box, Typography, TextareaAutosize } from '@mui/material'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { useState, useEffect } from 'react'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useParams } from "react-router-dom";
import axios from 'axios'

function PostAdd() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [image, setImage] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/posts/${id}`);
                setTitle(response.data.title);
                setContent(response.data.content);
                setImage(response.data.image);
            } catch (error) {
                console.error("Error fetching post:", error);
            }
        };
        fetchPost();
    }, [id]);

    const hundelSubmit = async (e) => {
        e.preventDefault()

        if (!title || !content || !image) {
            toast.error("Please fill in all fields")
            return
        }

        const post = { title, content, image }

        try {

            if (id) {
                await axios.put(`http://localhost:3000/posts/${id}`, post)
                toast.success("Post updated successfully")
            } else {
                await axios.post('http://localhost:3000/posts', post)
                toast.success("Post added successfully")
            }

            setTitle('')
            setContent('')
            setImage('')

            setTimeout(() => {
                navigate('/tutoriels')
            }, 1000)

        } catch (error) {
            toast.error("An error occurred")
        }
    }

    return (
        <div>
            <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            <Typography variant="h1" sx={{ textAlign: "center", margin: "0.67em 0", fontSize: "2em" }}>{id ? "Edit l'article: " + title : "Add New Post"}</Typography>
            
            <Box component="form" onSubmit={hundelSubmit} sx={{ maxWidth: "400px", margin: "0 auto" }}>
                <TextField 
                    label="Title" 
                    variant="outlined" 
                    fullWidth 
                    margin="normal" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} />

                <TextareaAutosize
                    minRows={4}
                    placeholder="Enter your content"
                    style={{ width: "calc(100% - 28px)", height: "40px", marginTop: "16px", padding: "16px 14px" }}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <TextField 
                    label="Image URL" 
                    variant="outlined" 
                    fullWidth 
                    margin="normal" 
                    value={image} 
                    onChange={(e) => setImage(e.target.value)} />

                <img src={image} alt={title} className="post-details-img" />

                <Button type="submit" variant="contained" fullWidth sx={{ marginTop: "20px" }}>{id ? "Update Article" : "Add new article"}</Button>
            </Box>
        </div>
    );
}

export default PostAdd;