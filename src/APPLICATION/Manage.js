import React from 'react'
import {BrowserRouter, Link,Route, Routes } from "react-router-dom"
import { lazy } from 'react'
import { Suspense } from 'react'
const HomePage=lazy(()=>import("./HomePage"))
const Login=lazy(()=>import("./Login"))
const Register=lazy(()=>import("./Register"))
const Manage = () => {
  return (
    <>
<BrowserRouter>
<Suspense fallback={<h1>Loading.....</h1>}> 
<nav>
    <Link to="/HomePage">HomePage</Link>
    <Link to="/Login">Login</Link>


</nav>

<Routes>
    <Route path="/HomePage" element={<HomePage/>}/>
    <Route path="/Login" element={<Login/>}/>
    <Route path="/Register" element={<Register/>}/>

</Routes>
</Suspense>
</BrowserRouter>
    </>
  )
}

export default Manage
