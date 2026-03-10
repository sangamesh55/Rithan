import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import "./index.css";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = useNavigate();

  return (
    <>
      <div id="contain">
        <div id="contain1">
          <marquee scrolldelay="2" scrollamount="2">
            CALL US NOW &nbsp; <IoCall /> 94886 76768, +91 73737 23163
          </marquee>
        </div>
        <div id="contain2">
          <FaFacebookF />
          &nbsp;
          <FaInstagram />
          &nbsp;
          <FaYoutube />
        </div>
      </div>

      <div style={{position:"sticky" , top:"0", zIndex:"1000"}}>
        <header className="navbar">
          <div className="nav-container">
            <div className="logo-section">
              <img src={require("./images/logo.jpeg")} alt="" />
            </div>

            <div
              className={`hamburger ${menuOpen ? "active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>

            <nav className={`menu ${menuOpen ? "show" : ""}`}>
              <ul>
                <li>
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    HOME
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/aboutpage"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    ABOUT US
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/projectpage"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    PROJECTS
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/interiorpage"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    SMART HOME INTERIOR
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/locatepage"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    LOCATE US
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/contactpage"
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    CONTACT US
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </header>
      </div>
    </>
  );
};

export default Navbar;
