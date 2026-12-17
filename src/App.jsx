import { useState } from 'react'
import Error404 from './pages/error404.jsx'
import Header from './component/header.jsx'
import Card from './component/Card.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import TaskInput from './component/taskInput.jsx'
import MyContext from './utile/MyContext.js'
import userContext from './utile/userContext.js'
import './App.css'
import Home from './component/Home.jsx'
import BlogAdd from './pages/blogAdd.jsx'
import HomePage from './pages/homePage.jsx'
import Hooks from './pages/hooks.jsx'
import Forms from './pages/forms.jsx'
import Tutoriels from './pages/tutoriels.jsx'
import {Route, Routes} from 'react-router-dom'
import ProtectedRoutes from './utile/protectedRoutes.jsx'
import Login from './pages/login.jsx'
import TestCp from './pages/TestCp.jsx'
import Layout from './component/Layout.jsx'
import Blog from './pages/blog.jsx'
import BlogDetails from './pages/blogInfo.jsx'
import PostAdd from './pages/PostAdd.jsx'
import PostDetails from './pages/PostDetails.jsx'
import Weather from './pages/weather.jsx'


function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const people = [
    { name: "Zakaria", age: 30, city: "Paris", gender: "male", tel: "123-456-7890", category: "friend" },
    { name: "Sarah", age: 27, city: "Lyon", gender: "female", tel: "987-654-3210", category: "family" },
    { name: "Yanis", age: 32, city: "Marseille", gender: "male", tel: "456-789-0123", category: "friend" },
    { name: "Lina", age: 25, city: "Nice", gender: "female", tel: "321-654-9870", category: "family" },
    { name: "Amine", age: 30, city: "Paris", gender: "male", tel: "654-321-0987", category: "friend" },
    { name: "Aziz", age: 27, city: "Lyon", gender: "male", tel: "789-012-3456", category: "family" },
  ];

  return (
    <>
      {/* <Header user={user} /> */}

      <Routes>
        {/* <Route path="/" element={<HomePage people={people} />} /> */}
        <Route path="/" element={<Layout user={user} />} >
          <Route index element={<HomePage people={people} />} />
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoutes isAuthenticated={isAuthenticated} />}>
            <Route path="/hooks" element={<Hooks />} />
          </Route>

          <Route path="/contact" element={<Forms />} />
          <Route path="/blogs" element={<Blog />}/>
          <Route path="/blog/add" element={<BlogAdd/>}/>
          <Route path="/blog/view/:id" element={<BlogDetails />} />
          <Route path="/blog/edit/:id" element={<BlogAdd/>}/>

          <Route path="/tutoriels" element={<Tutoriels />} />
          <Route path="/tuto/blog/add" element={<PostAdd />} />
          <Route path="/tuto/blog/view/:id" element={<PostDetails />} />
          <Route path="/tuto/blog/edit/:id" element={<PostAdd />} />

          {/* Nested Routes */}
          <Route path="/test" element={<Hooks />}>
            <Route index element={<Hooks />} />
            <Route path="add" element={<h1>Add Page</h1>} />
            <Route path="delete" element={<h1>Delete Page</h1>} />
          </Route>

          {/* TestCp Nested Routes and using Outlet */}
          <Route path="/testCp" element={<TestCp />}>
            <Route index element={<h1>TestCp Index Page</h1>} />
            <Route path="add" element={<h1>Add Page</h1>} />
            <Route path="delete" element={<h1>Delete Page</h1>} />
          </Route>

          <Route path="/weather" element={<Weather />} />

          <Route path="/people/:pid" element={<Card people={people} />} />
          <Route path="*" element={<Error404 />} />
        </Route>
        
      </Routes>

    </>
  )
}

export default App
