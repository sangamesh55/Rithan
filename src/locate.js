import React from "react";
import Navbar from "./navbar";
import Footer from "./footer";
import { IoArrowForwardCircleOutline } from "react-icons/io5";

const Locate = () => {
  return (
    <>
      <Navbar />
      <div>
        <div id="banner">
          <img src={require("./images/bannerlocate.png")} alt="" id="img1" />
        </div>
      </div>

      <br/>
      <br/>
      <div id="locateus">
        <div id="get">
            Gobichettipalayam Location <IoArrowForwardCircleOutline />
        </div>
        <br/>
        <div id="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.3176622413703!2d77.43248287481543!3d11.456981788736186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba93da2b0755727%3A0x910022e8d410f2ab!2sRithan%20Promoters!5e0!3m2!1sen!2sin!4v1771748850533!5m2!1sen!2sin"
            style={{ border: 0 }}
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            title="Google Map"
          ></iframe>
        </div>
      </div>
      <br/>
      <br/>

      <div id="locateus">
        <div id="get">
            Coonoor Location <IoArrowForwardCircleOutline />
        </div>
        <br/>
        <div id="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3911.795821575218!2d76.77788207481379!3d11.349618988836186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba895000e051fbf%3A0x5d60fb2e9ba677d2!2sGiris%20Gardens!5e0!3m2!1sen!2sin!4v1772258742140!5m2!1sen!2sin"
            style={{ border: 0 }}
            width="100%"
            height="100%"
            allowFullScreen=""
            loading="lazy"
            title="Google Map"
          ></iframe>
        </div>
      </div>

      <br/>
      <br/>
      <Footer/>
    </>
  );
};

export default Locate;
