
import '../header.css'
import { Link, useLocation } from 'react-router-dom'

function Header({ user }) {
    const menu = ["Home", "Blogs", "Hooks", "Contact", "Tutoriels", "Weather" ]
    const { pathname } = useLocation()

    const style = {
        color: "white",
        textAlign: "center",
        backgroundColor: "black"
    };

    return <div style={style} className="header">
                <nav>
                    <ul>
                        {menu.map((item) => {
                            const path = item === "Home" ? "/" : `/${item.toLowerCase()}`
                            return <li key={item} className={pathname === path ? 'active' : undefined}><Link to={path}>{item}</Link></li>
                        })}
                    </ul>
                </nav>
                {user && <p className="welcome">Bienvenue, {user.email}</p>}
            </div>

            
}

export default Header