import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import MainLayout from "../components/layouts/MainLayout/MainLayout.jsx";
import Home from "../pages/Home/Home.jsx";
import About from "../pages/About/About.jsx";
import Error from "../pages/Error/Error.jsx";


const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="*" element={<Error/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
