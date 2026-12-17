import '../blog.css'
import { Link } from 'react-router-dom'
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState, useEffect } from 'react';
import axios from 'axios'

function Tutoriels() {
    const [posts, setPosts] = useState([]);
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get('http://localhost:3000/posts');
                setPosts(response.data);
            } catch (error) {
                console.error("Error fetching posts:", error);
            }
        };
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/posts/${id}`);
            setPosts(posts.filter(post => post.id !== id));
        } catch (error) {
            console.error("Error deleting post:", error);
        }
    };

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };




    return (
        <div className={`blog-container ${theme}`}>
            <h1>Blog using API</h1>

            <Link to="/tuto/blog/add">Add new article</Link>
            {/* <button onClick={toggleTheme}>Toggle Theme</button> */}

            <ul className="article-list">
                {posts.map((post, index) => (
                    <li key={post.id}>
                        <img src={post.image} alt="Article" />
                        <div className="article-content">
                            <h2>{post.title}</h2>
                            <p>
                                {post.content}
                            </p>
                        </div>
                        <div className="article-actions">
                            <Link to={`/tuto/blog/view/${post.id}`} className="show-article" ><VisibilityIcon /></Link>
                            <Link to={`/tuto/blog/edit/${post.id}`} className="edit-article" ><EditIcon /></Link>
                            <Link to="#" className="remover-article" onClick={() => handleDelete(post.id)}><DeleteIcon /></Link>
                        </div>
                    </li>
                ))}
            </ul>

        </div>
    );
}

export default Tutoriels;