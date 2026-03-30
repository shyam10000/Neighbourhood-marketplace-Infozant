import { BrowserRouter as Router,Routes,Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Posts from "./pages/Posts"
import Services from "./pages/Services"

import "./App.css"

function App(){

  return(

    <Router>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/posts" element={<Posts/>}/>
        <Route path="/services" element={<Services/>}/>

      </Routes>

    </Router>

  )
}

export default App