import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from '../components/Header';
import MatrixGenerator from '../components/MatrixGenerator';
import Footer from '../components/Footer';
import Homepage from '../components/Homepage';

const Routing = () => {
  return (
    <BrowserRouter>
    <Routes>
     <Route path="/" element={<Homepage />} />
     <Route path="Header" element={<Header />} />
     <Route path="MatrixGenerator" element={<MatrixGenerator />} />
     <Route path="Footer" element={<Footer />} />
    </Routes>
    </BrowserRouter>
  )
}

export default Routing