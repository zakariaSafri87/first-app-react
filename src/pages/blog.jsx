import '../blog.css'
import {TextField, Button , Box, Typography, TextareaAutosize } from '@mui/material'
import { ToastContainer } from 'react-toastify'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function Blog() {
    //const [articles, setArticles] = useState([JSON.parse(localStorage.getItem('articles') || '[]')])
    const [articles, setArticles] = useState([])

    
    useEffect(() => {
        const storedArticles = JSON.parse(localStorage.getItem('articles') || '[]')
        setArticles(storedArticles)
    }, [])

    const handleDelete = (index) => {
        const updateArticles = articles.filter((_, i) => {
            return i !== index
        })
        setArticles(updateArticles)
        localStorage.setItem('articles', JSON.stringify(updateArticles))
        toast.success("The item has been successfully deleted.")
    }

    return (
        <div>
            <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
            <Typography variant="h1" gutterBottom sx={{ textAlign: "center", margin: "0.67em 0", fontSize: "2em" }} >
                Blog Articles
            </Typography>

            <p>Welcome to the blog page. Here you can find the latest articles and updates.</p>
            <Link to="/blog/add">Add new article</Link>

            <ul className="article-list">
                {articles.map((article, index) => (
                    <li key={index + 1}>
                        <div className="article-content">
                            <h2>{article.title}</h2>
                            <p>{article.content.substring(0, 100)}{article.content.length > 100 ? '...' : ''}</p>
                        </div>
                        <div className="article-actions">
                            <Link to={`/blog/view/${index + 1}`} className="show-article" ><VisibilityIcon /></Link>
                            <Link to={`/blog/edit/${index + 1}`} className="edit-article" ><EditIcon /></Link>
                            <Link to="#" className="remover-article" onClick={() => handleDelete(index)}><DeleteIcon /></Link>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Blog;


