import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from "../layouts/MainLayout/MainLayout.jsx";
import Home from "../pages/Home/Home.jsx";
import About from "../pages/About/About.jsx";
import Error from "../pages/Error/Error.jsx";
import Housing from "../pages/Housing/Housing.jsx";


const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/housing/:id" element={<Housing/>}/>
          <Route path="*" element={<Error/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
