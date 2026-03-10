import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Frontpage from "./frontpage";
import About from "./about";
import Project from "./project";
import Locate from "./locate";
import Contact from "./contact";
import Interior from "./interior";

const Parent = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Frontpage />} />
          <Route path="/aboutpage" element={<About />} />
          <Route path="/projectpage" element={<Project />} />
          <Route path="/locatepage" element={<Locate/>}/>
          <Route path="/contactpage" element={<Contact />} />
          <Route path="/interiorpage" element={<Interior />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Parent;
