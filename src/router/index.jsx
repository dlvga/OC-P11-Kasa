import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Header from "../components/Header/Header.jsx";
import Home from "../pages/Home/Home.jsx";
import About from "../pages/About/About.jsx";
import Error from "../pages/Error/Error.jsx";
import Footer from "../components/Footer/Footer.jsx";

const Router = () => {
  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="*" element={<Error/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default Router;
