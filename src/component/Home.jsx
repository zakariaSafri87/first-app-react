import MyContext from "../utile/MyContext.js";  
import { useContext } from "react";


function Home() {
    const { theme, toogleTheme } = useContext(MyContext);

    return (
        <div>
            <h1>theme is {theme}</h1>
            <button onClick={toogleTheme} style={{ backgroundColor: theme === "light" ? "#333" : "#fff", color: theme === "light" ? "#fff" : "#000" }}>Toggle Theme</button>
        </div>
    );
}

export default Home;