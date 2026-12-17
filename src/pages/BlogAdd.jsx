import {TextField, Button , Box, Typography, TextareaAutosize } from '@mui/material'
import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from 'react-toastify'
import { useState, useEffect } from 'react'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { useParams } from "react-router-dom";


function BlogAdd() {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const navigate = useNavigate()
    const { id } = useParams()
    
    useEffect(() => {
        if (id) {
            const storedArticles = JSON.parse(localStorage.getItem('articles') || '[]')
            const article = storedArticles[id - 1]
            if (article) {
                setTitle(article.title)
                setContent(article.content)
            }
        }
    }, [id])

    const hundelSubmit = (e) => {
        e.preventDefault()

        if(title && content) {
            const newArticle = { title, content }
            const storedArticles = JSON.parse(localStorage.getItem('articles') || '[]')

            if (id) {
                storedArticles[id - 1] = newArticle // update article if id exists
            } else {
                storedArticles.push(newArticle) // add new article if id does not exist
            }

            localStorage.setItem('articles', JSON.stringify(storedArticles))
            setTitle('')
            setContent('')
            //navigate('/blogs')
            if (id) {
                toast.success("Article updated successfully!")
            } else {
                toast.success("Form submitted successfully!")
            }

            setTimeout(() => {
                navigate('/blogs')
            }, 1000)

        } else {
            toast.error('Please fill in the fields.');
        } 
    }

    return (
        <div>
            <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            <Typography variant="h1" sx={{ textAlign: "center", margin: "0.67em 0", fontSize: "2em" }}>{id ? "Edit l'article: " + title : "Add Blog Article"}</Typography>
            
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

                <Button type="submit" variant="contained" fullWidth sx={{ marginTop: "20px" }}>{id ? "Update Article" : "Add new article"}</Button>
            </Box>

        </div>
    );
}

export default BlogAdd;