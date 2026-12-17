import { Outlet } from 'react-router-dom'
import Header from './header.jsx'


function Layout({ user }) {
  return (
    <div className="layout">
        <Header user={user} />
        <Outlet />
    </div>
  )
}

export default Layout;