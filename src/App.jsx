import React from 'react'
import Login from './pages/login/Login'
import Register from './pages/register/Register'
import VerifyEmail from './pages/emailverify/EmailVerify'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {BrowserRouter, Route, Routes} from "react-router-dom"

function App() {
  return (
    <>
{/* <ToastContainer/> */}
<BrowserRouter>
<Routes>
<Route path="/register" element={<Register/>}/>
<Route path="/" element={ <Login/>}/>
<Route path="/email-verify" element={ <VerifyEmail/>}/>
</Routes>
</BrowserRouter>




    </>
 
  )
}

export default App