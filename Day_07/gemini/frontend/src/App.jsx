import React from "react";
import {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Home from './pages/Home.jsx'
import MyAi from './pages/MyAI.jsx'
import Navbar from "./Component/NavBar.jsx";


export default function App()
{
    return(

        <BrowserRouter>
        
           <Navbar/>
        
        <Routes>
            <Route path="/" element={<Home/>} ></Route>
            <Route path="/MyAI" element={<MyAi/>} ></Route>
        </Routes>
        
        
        
        
        </BrowserRouter>



    )
}