import React from "react";
import Navbar from "./navbar";
import Enquiry from "./enquiry";
import Footer from "./footer";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div>
        <div id="banner">
          <img src={require("./images/bannercontact.png")} alt="" id="img1" />
        </div>
      </div>
      <br />
      <br />
      <div>
        <section id="contact-section">
          <h1 id="title">Contact Us</h1>

          <div id="contact-container">
            <div id="contact-left">
              <h2>Address</h2>
              <p>
                RITHAN PROMOTERS PVT.LTD
              </p>
              <p>
                📍 11, Nadu Street, <br />
                Gobichettipalaym, <br />
                Erode District - 638452.
              </p>
              <p>
                📍 Ottupattarai, <br />
                Coonoor, <br />
                Nilgiris, Tamil Nadu - 643105.
              </p>

              <h2>Call Us</h2>
              <p>📞 +91 73737 23163</p>
              <p>📞 +91 94886 76768</p>

              <h2>Email Support</h2>
              <p>✉ rithanpromoters@gmail.com</p>
            </div>

            <div id="contact-right">
              <Enquiry />
            </div>
          </div>
        </section>
      </div>

      <br/>
      <br/>
      <Footer/>
    </>
  );
};

export default Contact;
