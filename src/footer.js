import React from "react";
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaTwitter } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {

  const navigation = useNavigate();
  return (

    
    <>
      <div>
        <footer id="footer">
          <div id="container5">

            <div id="footer-col">
              <h3>About RITHAN</h3>
              <p>
                Incorporated in the year 2005, at Gobichettipalayam (Tamil Nadu,
                India), “RITHAN PROMOTERS – Property Developers”, are one of the
                leading Service Providers of Real Estate Services, Property
                Development Services, Property Consultancy Services.
              </p>

              <div id="social-icons">
                <FaFacebookF />
                <FaTwitter />
                <FaLinkedinIn />
                <FaInstagram />
              </div>
            </div>

            <div id="footer-col">
              <h3>Useful Links</h3>
              <ul>
                <li>
                  <a href="#" onClick={()=>{navigation(`/aboutpage`)}}>+ About Us</a>
                </li>
                <li>
                  <a href="#" onClick={()=>{navigation(`/projectpage`)}}>+ Our Project</a>
                </li>
                <li>
                  <a href="#" onClick={()=>{navigation(`/locatepage`)}}>+ Locate Us</a>
                </li>
                <li>
                  <a href="#" onClick={()=>{navigation(`/contactpage`)}}>+ Contact Us</a>
                </li>
              </ul>
            </div>

            <div id="footer-col">
              <h3>Recent Photos</h3>
              <div id="gallery">
                <img src={require("./images/house1.jpg")} alt="house1"/>
                <img src={require("./images/house2.jpg")} alt="house2"/>
                <img src={require("./images/house3.jpg")} alt="house3"/>
                <img src={require("./images/house4.jpg")} alt="house4"/>
              </div>
              <a href="#" id="map-link">
                Find Us On Map →
              </a>
            </div>

            <div id="footer-col">
              <h3>Get In Touch</h3>

              <p>
                <FaMapMarkerAlt id="icon5" />
                RITHAN PROMOTERS,
                <br />
                11, Nadu Street,
                <br />
                Gobichettipalayam,
                <br />
                Erode District - 638452.
              </p>

              <p>
                <FaMapMarkerAlt id="icon5" />
                RITHAN PROMOTERS,
                <br />
                Ottupattarai,
                <br />
                Coonoor,
                <br />
                Nilgiris , Tamil Nadu - 643105.
              </p>


              <p>
                <FaPhoneAlt id="icon5" />
                +91 7373723163 , 9488676768
              </p>

              <p>
                <FaEnvelope id="icon5" />
                rithanpromoters@gmail.com
              </p>
            </div>
          </div>

          <div id="footer-bottom">
            Copyright © 2025 RITHAN PROMOTERS - PROPERTY DEVELOPERS. Designed by
            ApexTec
          </div>
        </footer>
      </div>
    </>
  );
};

export default Footer;
