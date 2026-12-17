import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function BlogView() {
    const { id } = useParams();
    const [article, setArticle] = useState(null);

    useEffect(() => {
        const storedArticles = JSON.parse(localStorage.getItem('articles') || '[]');
        setArticle(storedArticles[id - 1]);
    }, [id]);

    if (!article) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>{article.title}</h1>
            <p>{article.content}</p>
        </div>
    );
}

export default BlogView;